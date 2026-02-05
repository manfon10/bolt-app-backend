import { v4 as uuid } from "uuid";

import { PaymentProvider, PaymentType, PaymentStatus, RentalStatus } from "../../../../shared/application/interfaces";
import { AppError } from "../../../../shared/domain/errors";
import { calculateModbusChecksum } from "../../../../shared/helpers";
import { envs } from "../../../../shared/infraestructure/config";

import { PaymentRepository } from "../../../payment/domain/repositories";

import { StationEventType, BorrowingStatus } from "../../../station/application/interfaces";
import { StationRepository } from "../../../station/domain/repositories";
import { StationMessagingService } from "../../../station/infraestructure/services";

import { UserEntity } from "../../../user/domain/entities";

import { RentalRepository } from "../../domain/repositories";

import { CreateRentalRequestDto } from "../dto";

export class CreateRentalUseCase {
  constructor(
    private readonly stationRepository: StationRepository,
    private readonly rentalRepository: RentalRepository,
    private readonly paymentRepository: PaymentRepository,
    private readonly stationMessaging: StationMessagingService,
    private readonly paymentProvider: PaymentProvider
  ) {}

  async execute(data: CreateRentalRequestDto): Promise<any> {
    const { station: deviceId, user } = data;

    await this.validateUserCanCreateRental(user.id);

    const station = await this.validateStation(deviceId);

    const { customer_id, payment_method } = this.validatePaymentSetup(user);

    const order_id = uuid().replace(/-/g, "").slice(0, 16);

    const metadata = {
      user_id: user.id,
      order_id,
      payment_method_id: payment_method.id,
      payment_type: PaymentType.PREAUTHORIZED,
    };

    const preauthorizedPayment = await this.paymentProvider.createPaymentIntent({
      capture: true,
      description: "Preautorización de pago por renta de bateria",
      token: payment_method.token,
      installments: 1,
      transaction_amount: 50000,
      metadata,
      customer_id,
    });

    if (
      preauthorizedPayment.status === PaymentStatus.REJECTED ||
      preauthorizedPayment.status === PaymentStatus.CANCELLED ||
      preauthorizedPayment.status === PaymentStatus.REFUNDED
    ) {
      const rental = await this.rentalRepository.create({
        order_id,
        start_station_id: station.id,
        status: RentalStatus.CANCELLED,
        user_id: user.id,
      });

      await this.paymentRepository.create({
        amount: 50000,
        currency: "COP",
        idempotency_key: preauthorizedPayment.idempotency_key,
        metadata,
        payment_type: PaymentType.PREAUTHORIZED,
        provider: envs.PAYMENT_PROVIDER,
        provider_payment_id: preauthorizedPayment.id,
        status: PaymentStatus.CANCELLED,
        user_id: user.id,
        rental_id: rental.id,
        payment_method_id: payment_method.id,
      });

      throw AppError.badRequest("El cobro preautorizado fue rechazado, intente con otro metodo de pago.");
    }

    if (preauthorizedPayment.status === PaymentStatus.REQUIRES_ACTION) {
      const rental = await this.rentalRepository.create({
        order_id,
        start_station_id: station.id,
        status: RentalStatus.PENDING,
        user_id: user.id,
      });

      await this.paymentRepository.create({
        amount: 50000,
        currency: "COP",
        idempotency_key: preauthorizedPayment.idempotency_key,
        metadata,
        payment_type: PaymentType.PREAUTHORIZED,
        provider: envs.PAYMENT_PROVIDER,
        provider_payment_id: preauthorizedPayment.id,
        status: PaymentStatus.REQUIRES_ACTION,
        user_id: user.id,
        rental_id: rental.id,
        payment_method_id: payment_method.id,
      });

      return {
        message: "Se requiere autorización por parte del usuario.",
        client_secret: preauthorizedPayment.client_secret,
        requires_action: true,
      };
    }

    if (preauthorizedPayment.status === PaymentStatus.APPROVED) {
      const message_id = new Date().getTime();
      const checksum = calculateModbusChecksum(`{BW,${message_id},${order_id}}`);

      let consumerTag: string;

      try {
        const responsePromise = new Promise<void>((resolve, reject) => {
          const timeout = setTimeout(() => {
            this.stationMessaging.cancelSubscription(consumerTag);

            reject(AppError.internalServer("Tiempo de espera terminado."));
          }, 30000);

          const eventHandler = async (event: string) => {
            try {
              const cleanedMessage = event.replace(/[{}]/g, "");

              const fields = cleanedMessage.split(",").map((field) => field.trim());

              const [command, ...params] = fields;

              switch (command) {
                case StationEventType.BW: {
                  const [, orderId, rentalStatus, slotId, batteryId] = params;

                  const battery = await this.stationRepository.findBatteryBySerialNumber(batteryId);

                  const rental = await this.rentalRepository.create({
                    battery_id: battery?.id!,
                    order_id: orderId,
                    start_slot: +slotId,
                    start_station_id: station.id,
                    status: RentalStatus.IN_PROGRESS,
                    user_id: user.id,
                  });

                  await this.paymentRepository.create({
                    amount: 50000,
                    currency: "COP",
                    idempotency_key: preauthorizedPayment.idempotency_key,
                    metadata,
                    payment_type: PaymentType.PREAUTHORIZED,
                    provider: envs.PAYMENT_PROVIDER,
                    provider_payment_id: preauthorizedPayment.id,
                    status: PaymentStatus.REQUIRES_CAPTURE,
                    user_id: user.id,
                    rental_id: rental.id,
                    payment_method_id: payment_method.id,
                  });

                  if (+rentalStatus === BorrowingStatus.BORROWING_SUCCESSFUL) {
                    clearTimeout(timeout);

                    const fb_message_id = new Date().getTime();

                    const fb_checksum = calculateModbusChecksum(`{BR,${fb_message_id},${orderId}}`);

                    await this.stationMessaging.sendCommandToStation(
                      deviceId,
                      `{BR,${fb_message_id},${orderId},${fb_checksum}}`
                    );

                    await this.stationMessaging.cancelSubscription(consumerTag);

                    resolve();
                  }

                  if (+rentalStatus === BorrowingStatus.BORROWING_FAILED) {
                    clearTimeout(timeout);

                    await this.stationMessaging.cancelSubscription(consumerTag);

                    reject(AppError.notFound("No hay un banco de energía adecuado disponible."));
                  }

                  break;
                }
              }
            } catch (error) {
              clearTimeout(timeout);

              await this.stationMessaging.cancelSubscription(consumerTag);

              reject(error);
            }
          };

          this.stationMessaging
            .subscribeToSpecificStationEvents(deviceId, eventHandler)
            .then((tag) => {
              consumerTag = tag;

              return this.stationMessaging.sendCommandToStation(deviceId, `{BW,${message_id},${order_id},${checksum}}`);
            })
            .catch((error) => {
              clearTimeout(timeout);

              reject(error);
            });
        });

        await responsePromise;
      } catch (error) {
        throw error;
      }
    }
  }

  private async validateUserCanCreateRental(user_id: number) {
    const hasActiveRental = await this.rentalRepository.hasActiveRental(user_id);

    if (hasActiveRental) {
      throw AppError.badRequest("El usuario tiene una batería en uso.");
    }
  }

  private async validateStation(device_id: string) {
    const station = await this.stationRepository.findByDeviceId(device_id);

    if (!station) {
      throw AppError.badRequest("La estación solicitada no existe.");
    }

    return station;
  }

  private validatePaymentSetup(user: UserEntity) {
    const paymentMethod = user.payment_methods?.find(
      (method) => method.is_default && !method.is_deleted && method.provider === envs.PAYMENT_PROVIDER
    );

    const customerId = user.payment_customers?.find(
      (customer) => customer.provider === envs.PAYMENT_PROVIDER
    )?.customer_id;

    if (!customerId) {
      throw AppError.badRequest("El cliente no esta registrado en nuestra pasarela.");
    }

    if (!paymentMethod) {
      throw AppError.badRequest("Agregar un método de pago.");
    }

    return {
      payment_method: paymentMethod,
      customer_id: customerId,
    };
  }
}
