import { AppError } from "../../../../shared/domain/errors";

import { PaymentMethodRepository } from "../../domain/repositories";

export class DeletePaymentMethodUseCase {
  constructor(private readonly paymentMethodRepository: PaymentMethodRepository) {}

  async execute(id: number): Promise<void> {
    const method = await this.paymentMethodRepository.findById(id);

    const hasActive = await this.paymentMethodRepository.hasActiveRental(id);

    if (hasActive) {
      throw AppError.badRequest("No puedes eliminar este método, tiene una renta activa.");
    }

    if (!method) {
      throw AppError.notFound("El metodo seleccionado no existe.");
    }

    await this.paymentMethodRepository.deletePaymentMethod(id);
  }
}
