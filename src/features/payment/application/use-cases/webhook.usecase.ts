import { PaymentWebhookEvent, PaymentStatus } from "../../../../shared/application/interfaces";

import { PaymentRepository } from "../../domain/repositories";

export class WebHookUseCase {
  constructor(private readonly paymentRepository: PaymentRepository) {}

  async execute(data: PaymentWebhookEvent | null): Promise<void> {
    if (data) {
      const isIdempotencyExist = await this.paymentRepository.findByidempotencyKey(data.idempotency_key);

      // TODO: VALIDAR LOS TIPOS DE EVENTOS PORQUE AL CREAR UN PREAUTORIZADO CREA EL REGISTRO COMO RECHAZADO

      if (!isIdempotencyExist) {
        if (data.status === PaymentStatus.REJECTED) {
          await this.paymentRepository.create({
            event_id: data.id,
            amount: data.amount,
            currency: data.currency.toUpperCase(),
            metadata: data.raw.metadata,
            payment_method_id: data.raw.metadata.payment_method_id,
            payment_type: data.raw.metadata.payment_type,
            provider: data.provider,
            provider_payment_id: data.raw.id,
            status: data.status,
            user_id: data.raw.metadata.user_id,
            idempotency_key: data.idempotency_key,
          });
        }
      }

      return;
    }
  }
}
