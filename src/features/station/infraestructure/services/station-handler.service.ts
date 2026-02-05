import { PaymentProvider, PaymentType, PaymentStatus, RentalStatus } from "../../../../shared/application/interfaces";
import { calculateModbusChecksum, calculateRentalPrice, generateSignedQr } from "../../../../shared/helpers";
import { envs } from "../../../../shared/infraestructure/config";

import { PaymentRepository } from "../../../payment/domain/repositories";

import { RentalRepository } from "../../../rental/domain/repositories";

import { StationEventType } from "../../application/interfaces";

import { StationRepository } from "../../domain/repositories";

import { StationMessagingService } from "./station-messaging.service";

export class StationHandlerService {
  constructor(
    private readonly stationRepository: StationRepository,
    private readonly rentalRepository: RentalRepository,
    private readonly paymentRepository: PaymentRepository,
    private readonly stationMessaging: StationMessagingService,
    private readonly paymentProvider: PaymentProvider
  ) {}

  async handleEvent(event: string, routingKey: string): Promise<void> {
    const eventType = this.determineEventType(event);

    switch (eventType) {
      case StationEventType.AC:
        await this.handleACEvent(event);
        break;
      case StationEventType.AE:
        await this.handleAEEvent(event);
        break;
      case StationEventType.CQ:
        await this.handleCQEvent(event);
        break;
      case StationEventType.SQ:
        await this.handleSQEvent(event);
        break;
      case StationEventType.CN:
        await this.handleCNEvent(event);
        break;
      case StationEventType.RS:
        await this.handleRSEvent(event, routingKey.split(".")[2]);
        break;
      case StationEventType.FB:
        await this.handleFBEvent(event, routingKey.split(".")[2]);
        break;
      default:
        console.log(`Evento desconocido: ${eventType}`);
    }
  }

  private async handleACEvent(event: string): Promise<void> {
    const cleanedMessage = event.replace(/[{}]/g, "");

    const fields = cleanedMessage.split(",").map((field) => field.trim());

    const [
      ,
      ,
      qr_code_number,
      device_address,
      device_info,
      signalStrength,
      firmware_version,
      totalSlots,
      ...slotsData
    ] = fields;

    const device = await this.stationRepository.findByDeviceId(qr_code_number);

    if (!device) {
      const qr_code = await generateSignedQr(qr_code_number);

      const station = await this.stationRepository.create({
        device_address,
        device_id: qr_code_number,
        device_info,
        firmware_version,
        last_heartbeat: new Date(),
        qr_code_number,
        signal_strength: +signalStrength,
        total_slots: +totalSlots,
        qr_code,
      });

      await this.processSlots(slotsData, station.id);
    } else {
      await this.stationRepository.updateByDeviceId(qr_code_number, {
        device_address,
        device_info,
        firmware_version,
        last_heartbeat: new Date(),
        signal_strength: +signalStrength,
        total_slots: +totalSlots,
      });

      await this.processSlots(slotsData, device.id, true);
    }
  }

  private async handleAEEvent(event: string): Promise<void> {
    const cleanedMessage = event.replace(/[{}]/g, "");

    const fields = cleanedMessage.split(",").map((field) => field.trim());

    const [, , stationId, , ...slotsData] = fields;

    const device = await this.stationRepository.findByDeviceId(stationId);

    if (device) {
      slotsData.slice(0, -1).map(async (slotString) => {
        const [slotId, slotStatus, slotVersion, cycles, batteryStatus, actualTotalCapacity] = slotString.split(":");

        await this.stationRepository.updateBatteryBySlotAndStationId(+slotId, device.id, {
          cycle_count: +cycles,
          actual_total_capacity: +actualTotalCapacity,
          status: +batteryStatus,
          station_id: device.id,
        });

        const slotUpdatePayload = {
          status: +slotStatus,
          slot_version: slotVersion,
          last_updated: new Date(),
        };

        await this.stationRepository.updateSlotByStationId(+slotId, device.id, slotUpdatePayload);
      });
    }
  }

  private async handleCQEvent(event: string): Promise<void> {
    console.log(event, this.stationRepository);
  }

  private async handleCNEvent(event: string): Promise<void> {
    console.log(event, this.stationRepository);
  }

  private async handleFBEvent(event: string, station_id: string): Promise<void> {
    const cleanedMessage = event.replace(/[{}]/g, "");

    const fields = cleanedMessage.split(",").map((field) => field.trim());

    const [, , orderId, , slotId, , powerLevel, batteryLockStatus, batteryLineStatus] = fields;

    const device = await this.stationRepository.findByDeviceId(station_id);

    if (device) {
      await this.stationRepository.updateBatteryBySlotAndStationId(+slotId, device.id, {
        charge_percentage: +powerLevel,
        line_status: +batteryLineStatus,
        lock_status: +batteryLockStatus,
        slot_id: null,
        station_id: null,
      });

      await this.stationRepository.updateSlotByStationId(+slotId, device.id, {
        battery_id: null,
        last_updated: new Date(),
      });

      const message_id = new Date().getTime();

      const checksum = calculateModbusChecksum(`{BR,${message_id},${orderId}}`);

      await this.stationMessaging.sendCommandToStation(device.device_id, `{BR,${message_id},${orderId},${checksum}}`);

      await this.rentalRepository.updateByOrderId(orderId, {
        start_time: new Date(),
      });
    }
  }

  private async handleRSEvent(event: string, station_id: string): Promise<void> {
    const cleanedMessage = event.replace(/[{}]/g, "");

    const fields = cleanedMessage.split(",").map((field) => field.trim());

    const [, , slotStatus, slotId, powerBankId, powerLevel, batteryLockStatus, batteryLineStatus] = fields;

    const device = await this.stationRepository.findByDeviceId(station_id);

    if (device) {
      const battery = await this.stationRepository.createOrUpdateBattery({
        charge_percentage: +powerLevel,
        line_status: +batteryLineStatus,
        lock_status: +batteryLockStatus,
        serial_number: powerBankId,
        slot_id: +slotId,
        station_id: device.id,
      });

      await this.stationRepository.updateSlotByStationId(+slotId, device.id, {
        status: +slotStatus,
        battery_id: battery.id,
        last_updated: new Date(),
      });

      const message_id = new Date().getTime();

      const checksum = calculateModbusChecksum(`{BW,${message_id},${slotId},1}`);

      const sendCommand = await this.stationMessaging.sendCommandToStation(
        device.device_id,
        `{RS,${message_id},${slotId},1,${checksum}}`
      );

      if (sendCommand) {
        const rental = await this.rentalRepository.findActiveByBatteryId(battery.id);

        if (rental) {
          const paymentMethod = rental.user.payment_methods?.find(
            (method) => method.is_default && !method.is_deleted && method.provider === envs.PAYMENT_PROVIDER
          );

          const customerId = rental.user.payment_customers?.find(
            (customer) => customer.provider === envs.PAYMENT_PROVIDER
          )?.customer_id;

          if (paymentMethod && customerId) {
            const end_time = new Date();

            const cost = calculateRentalPrice(new Date(rental.start_time), end_time);

            const metadata = {
              user_id: rental.user.id,
              order_id: rental.order_id,
              payment_method_id: paymentMethod.id,
              payment_type: PaymentType.REGULAR,
            };

            const payment = await this.paymentProvider.createPaymentIntent({
              capture: false,
              customer_id: customerId,
              description: "Cobro por uso de alquiler de bateria",
              installments: 1,
              metadata,
              token: paymentMethod.token,
              transaction_amount: cost,
            });

            if (payment.status === PaymentStatus.APPROVED) {
              await this.rentalRepository.updateByBatteryId(battery.id, {
                end_time,
                end_slot: +slotId,
                end_station_id: device.id,
                cost: cost,
                is_completed: true,
                status: RentalStatus.COMPLETED,
              });

              await this.paymentRepository.create({
                amount: cost,
                currency: "COP",
                idempotency_key: payment.idempotency_key,
                metadata,
                payment_type: PaymentType.REGULAR,
                provider: envs.PAYMENT_PROVIDER,
                provider_payment_id: payment.id,
                status: PaymentStatus.APPROVED,
                user_id: rental.user.id,
                rental_id: rental.id,
                payment_method_id: paymentMethod.id,
              });

              const paymentRental = await this.paymentRepository.findByRentalId(rental.id);

              const preauthorized = paymentRental.find((payment) => payment.payment_type === PaymentType.PREAUTHORIZED);

              if (preauthorized) {
                const payment = await this.paymentProvider.releaseAuthorization(preauthorized.provider_payment_id);

                await this.paymentRepository.update(preauthorized.id, { status: payment.status });
              }
            }

            if (
              payment.status === PaymentStatus.REJECTED ||
              payment.status === PaymentStatus.CANCELLED ||
              payment.status === PaymentStatus.REFUNDED
            ) {
              // TODO: Acá pendiente para expulsar la misma bateria.
              // const fb_message_id = new Date().getTime();
              // const fb_checksum = calculateModbusChecksum(`{BR,${fb_message_id},${rental.order_id}}`);
              // mirar comando para explusar bateria nuevamente.
            }
          }
        }
      }

      console.log(`{RS,${message_id},${slotId},1,${checksum}}`);
    }
  }

  private async handleSQEvent(event: string): Promise<void> {
    console.log(event, this.stationRepository);
  }

  private determineEventType(event: string): string {
    const noBraces = event.replace(/[{}]/g, "");

    const firstPart = noBraces.split(",")[0];

    const lettersOnly = firstPart.replace(/[^A-Za-z]/g, "");

    return lettersOnly;
  }

  private async processSlots(slotsData: string[], stationId: number, isUpdate: boolean = false): Promise<void> {
    await Promise.all(
      slotsData.slice(0, -1).map(async (slotString) => {
        const [slotId, returnStatus, powerBankId, powerLevel, slotStatus] = slotString.split(":");

        const statusFlags = this.parseSlotStatus(slotStatus);

        if (powerBankId === "NULL") {
          if (isUpdate) {
            await this.stationRepository.updateBatteryBySlotAndStationId(+slotId, stationId, {
              slot_id: null,
              station_id: null,
            });

            await this.stationRepository.updateSlotByStationId(+slotId, stationId, {
              battery_id: null,
              last_updated: new Date(),
              ...statusFlags,
            });
          }
        } else {
          const battery = await this.stationRepository.createOrUpdateBattery({
            charge_percentage: +powerLevel,
            serial_number: powerBankId,
            station_id: stationId,
            slot_id: +slotId,
            return_status: +returnStatus,
          });

          const slotUpdatePayload = {
            battery_id: battery.id,
            last_updated: new Date(),
            ...statusFlags,
          };

          if (isUpdate) {
            await this.stationRepository.updateSlotByStationId(+slotId, stationId, slotUpdatePayload);
          } else {
            await this.stationRepository.createOrUpdateSlot({
              ...slotUpdatePayload,
              slot_id: +slotId,
              station_id: stationId,
            });
          }
        }
      })
    );
  }

  private parseSlotStatus(slotStatus: string): {
    charging_status: number;
    occupancy_status: number;
    lock_status: number;
    disable_status: number;
  } {
    return {
      charging_status: parseInt(slotStatus[0]), // Charging
      occupancy_status: parseInt(slotStatus[1]), // Occupancy
      lock_status: parseInt(slotStatus[2]), // Lock
      disable_status: slotStatus.length > 3 ? parseInt(slotStatus[3]) : 0, // Disable
    };
  }
}
