import { CreatePaymentMethodRequest, PaymentProvider } from "../../../../shared/application/interfaces";
import { AppError } from "../../../../shared/domain/errors";
import { envs } from "../../../../shared/infraestructure/config";

import { UserEntity } from "../../../user/domain/entities";
import { UserRepository } from "../../../user/domain/repositories";

import { PaymentMethodEntity } from "../../domain/entities";
import { PaymentMethodRepository } from "../../domain/repositories";

export class SavePaymentMethodUseCase {
  constructor(
    private readonly paymentProvider: PaymentProvider,
    private readonly paymentMethodRepository: PaymentMethodRepository,
    private readonly userRepository: UserRepository
  ) {}

  async execute(data: CreatePaymentMethodRequest): Promise<PaymentMethodEntity[]> {
    const { user_id, token, is_default } = data;

    const user = await this.userRepository.findById(user_id);

    if (!user) {
      throw AppError.badRequest("El usuario no existe.");
    }

    const customer_id = await this.createCustomerId(user);

    const paymentMethod = await this.paymentProvider.createMethod(customer_id, token);

    if (is_default) {
      await this.paymentMethodRepository.setDefaultMethod(user_id);
    }

    await this.paymentMethodRepository.create({
      user_id,
      provider: envs.PAYMENT_PROVIDER,
      is_default,
      token: paymentMethod.token,
      issuer: paymentMethod.brand,
      expiration_month: paymentMethod.expiration_month,
      expiration_year: paymentMethod.expiration_year,
      last_four_digits: paymentMethod.last_four_digits,
    });

    return this.paymentMethodRepository.findAllByUser(user_id);
  }

  private async createCustomerId(user: UserEntity): Promise<string> {
    let customerId = user.payment_customers?.find(
      (customer) => customer.provider === envs.PAYMENT_PROVIDER
    )?.customer_id;

    if (!customerId) {
      try {
        const customer = await this.paymentProvider.createCustomer({
          email: user.email,
          first_name: user.names,
          last_name: user.surnames,
        });

        await this.userRepository.createCustomer({
          customer_id: customer.id,
          provider: envs.PAYMENT_PROVIDER,
          user_id: user.id,
        });

        customerId = customer.id;
      } catch (customerError) {
        if (customerError instanceof Error) {
          if (customerError.message.includes("Token")) {
            throw AppError.internalServer("Error de configuración del proveedor de pagos");
          }

          if (customerError.message.includes("Network") || customerError.message.includes("timeout")) {
            throw AppError.internalServer("El servicio de pagos no está disponible temporalmente");
          }
        }

        throw AppError.internalServer("No se pudo crear el cliente en el proveedor de pagos");
      }
    }

    return customerId;
  }
}
