import { CreatePaymentMethodDto } from "../../application/dtos";

import { PaymentMethodDataSource } from "../../domain/datasources";
import { PaymentMethodEntity } from "../../domain/entities";
import { PaymentMethodRepository } from "../../domain/repositories";

export class PaymentMethodRepositoryImpl implements PaymentMethodRepository {
  constructor(private readonly datasource: PaymentMethodDataSource) {}

  async create(data: CreatePaymentMethodDto): Promise<PaymentMethodEntity> {
    return await this.datasource.create(data);
  }

  async deletePaymentMethod(id: number): Promise<void> {
    return this.datasource.deletePaymentMethod(id);
  }

  async findById(id: number): Promise<PaymentMethodEntity | null> {
    return this.datasource.findById(id);
  }

  async findAllByUser(user_id: number): Promise<PaymentMethodEntity[]> {
    return await this.datasource.findAllByUser(user_id);
  }

  async hasActiveRental(id: number): Promise<boolean> {
    return this.datasource.hasActiveRental(id);
  }

  async setDefaultMethod(user_id: number): Promise<void> {
    return await this.datasource.setDefaultMethod(user_id);
  }

  async update(id: number, data: Partial<CreatePaymentMethodDto>): Promise<void> {
    return this.datasource.update(id, data);
  }
}
