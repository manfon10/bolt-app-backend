import { PaymentMethodEntity } from "../../domain/entities";
import { PaymentMethodRepository } from "../../domain/repositories";

export class GetAllPaymentMethodsUseCase {
  constructor(private readonly paymentMethodRepository: PaymentMethodRepository) {}

  async execute(user_id: number): Promise<PaymentMethodEntity[]> {
    const methods = await this.paymentMethodRepository.findAllByUser(user_id);

    return methods;
  }
}
