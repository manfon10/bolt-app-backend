import { CreatePaymentMethodDto } from "../../application/dtos";
import { PaymentMethodEntity } from "../entities";

export abstract class PaymentMethodDataSource {
  abstract create(data: CreatePaymentMethodDto): Promise<PaymentMethodEntity>;
  abstract deletePaymentMethod(id: number): Promise<void>;
  abstract findById(id: number): Promise<PaymentMethodEntity | null>;
  abstract findAllByUser(user_id: number): Promise<PaymentMethodEntity[]>;
  abstract hasActiveRental(id: number): Promise<boolean>;
  abstract setDefaultMethod(user_id: number): Promise<void>;
  abstract update(id: number, data: Partial<CreatePaymentMethodDto>): Promise<void>;
}
