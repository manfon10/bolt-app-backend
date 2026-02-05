import { CreatePaymentDto } from "../../application/dtos";

import { PaymentDatasource } from "../../domain/datasources";
import { PaymentEntity } from "../../domain/entities";
import { PaymentRepository } from "../../domain/repositories";

export class PaymentRepositoryImpl implements PaymentRepository {
  constructor(private readonly datasource: PaymentDatasource) {}
  

  async create(data: any): Promise<PaymentEntity> {
    return this.datasource.create(data);
  }

  async findByProviderId(provider_payment_id: string): Promise<PaymentEntity | null> {
    return this.datasource.findByProviderId(provider_payment_id);
  }

  async findByRentalId(rental_id: number): Promise<PaymentEntity[]> {
    return this.datasource.findByRentalId(rental_id);
  }

  async findByidempotencyKey(idempotency_key: string): Promise<PaymentEntity | null> {
    return this.datasource.findByidempotencyKey(idempotency_key);
  }

  async update(id: number, data: Partial<CreatePaymentDto>): Promise<void> {
    return this.datasource.update(id, data);
  }

  async updateByRentalId(rental_id: number, data: Partial<CreatePaymentDto>): Promise<void> {
    return this.datasource.updateByRentalId(rental_id, data);
  }
}
