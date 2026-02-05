import PaymentMethod from "../../../../shared/infraestructure/database/sequelize/models/payment-method.model";
import Payment from "../../../../shared/infraestructure/database/sequelize/models/payment.model";
import Rental from "../../../../shared/infraestructure/database/sequelize/models/rental.model";

import { CreatePaymentMethodDto } from "../../application/dtos";

import { PaymentMethodDataSource } from "../../domain/datasources";
import { PaymentMethodEntity } from "../../domain/entities";

export class PaymentMethodDatasourceImpl implements PaymentMethodDataSource {
  async create(data: CreatePaymentMethodDto): Promise<PaymentMethodEntity> {
    const method = await PaymentMethod.create(data);

    return PaymentMethodEntity.fromObject(method);
  }

  async deletePaymentMethod(id: number): Promise<void> {
    await PaymentMethod.update({ is_deleted: true }, { where: { id } });
  }

  async findById(id: number): Promise<PaymentMethodEntity | null> {
    const method = await PaymentMethod.findOne({
      attributes: ["id", "expiration_month", "expiration_year", "last_four_digits", "issuer", "is_default"],
      where: { id },
    });

    return method ? PaymentMethodEntity.fromObject(method) : null;
  }

  async findAllByUser(user_id: number): Promise<PaymentMethodEntity[]> {
    const methods = await PaymentMethod.findAll({
      attributes: ["id", "expiration_month", "expiration_year", "last_four_digits", "issuer", "is_default"],
      where: { user_id, is_deleted: false },
    });

    return methods.map(PaymentMethodEntity.fromObject);
  }

  async hasActiveRental(id: number): Promise<boolean> {
    const rental = await Payment.findOne({
      where: { payment_method_id: id },
      include: [
        {
          as: "rental",
          model: Rental,
          where: { is_completed: false },
          required: true,
        },
      ],
    });

    return !!rental;
  }

  async setDefaultMethod(user_id: number): Promise<void> {
    const method = await PaymentMethod.findOne({ where: { user_id, is_default: true, is_deleted: false } });

    if (method) {
      await method.update({ is_default: false });
    }
  }

  async update(id: number, data: Partial<CreatePaymentMethodDto>): Promise<void> {
    await PaymentMethod.update(data, { where: { id } });
  }
}
