import { AppError } from "../../../../shared/domain/errors";

import { PaymentMethodRepository } from "../../domain/repositories";

export class SetDefaultPaymentMethodUseCase {
  constructor(private readonly paymentMethodRepository: PaymentMethodRepository) {}

  async execute(id: number, user_id: number): Promise<void> {
    const method = await this.paymentMethodRepository.findById(id);

    if (!method) {
      throw AppError.notFound("El metodo seleccionado no existe.");
    }

    const methodsUser = await this.paymentMethodRepository.findAllByUser(user_id);

    const methodIsDefault = methodsUser.find((method) => method.is_default);

    if (!methodIsDefault) {
      throw AppError.notFound("El usuario no tiene metodos de pago.");
    }

    await this.paymentMethodRepository.update(methodIsDefault.id, { is_default: false });

    await this.paymentMethodRepository.update(id, { is_default: true });
  }
}
