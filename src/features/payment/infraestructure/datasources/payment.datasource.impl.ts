import Payment from "../../../../shared/infraestructure/database/sequelize/models/payment.model";

import { CreatePaymentDto } from "../../application/dtos";

import { PaymentDatasource } from "../../domain/datasources";
import { PaymentEntity } from "../../domain/entities";

export class PaymentDatasourceImpl implements PaymentDatasource {
  async create(data: any): Promise<PaymentEntity> {
    const payment = await Payment.create(data);

    return PaymentEntity.fromObject(payment);
  }

  async findByProviderId(provider_payment_id: string): Promise<PaymentEntity | null> {
    const payment = await Payment.findOne({
      attributes: ["id", "provider_payment_id", "status"],
      where: { provider_payment_id },
    });

    return payment ? PaymentEntity.fromObject(payment) : null;
  }

  async findByRentalId(rental_id: number): Promise<PaymentEntity[]> {
    const payments = await Payment.findAll({
      attributes: ["id", "provider_payment_id", "status", "payment_type"],
      where: { rental_id },
    });

    return payments.map(PaymentEntity.fromObject);
  }

  async findByidempotencyKey(idempotency_key: string): Promise<PaymentEntity | null> {
    const payment = await Payment.findOne({ attributes: ["id"], where: { idempotency_key } });

    return payment ? PaymentEntity.fromObject(payment) : null;
  }

  async update(id: number, data: Partial<CreatePaymentDto>): Promise<void> {
    await Payment.update(data, { where: { id } });
  }

  async updateByRentalId(rental_id: number, data: Partial<CreatePaymentDto>): Promise<void> {
    await Payment.update(data, { where: { rental_id } });
  }
}
