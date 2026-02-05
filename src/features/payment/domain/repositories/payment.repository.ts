import { CreatePaymentDto } from "../../application/dtos";
import { PaymentEntity } from "../entities";

export abstract class PaymentRepository {
  abstract create(data: CreatePaymentDto): Promise<PaymentEntity>;
  abstract findByProviderId(provider_payment_id: string): Promise<PaymentEntity | null>;
  abstract findByRentalId(rental_id: number): Promise<PaymentEntity[]>;
  abstract findByidempotencyKey(idempotency_key: string): Promise<PaymentEntity | null>;
  abstract update(id: number, data: Partial<CreatePaymentDto>): Promise<void>;
  abstract updateByRentalId(rental_id: number, data: Partial<CreatePaymentDto>): Promise<void>;
}
