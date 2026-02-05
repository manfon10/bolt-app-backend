import { RentalEntity } from "../../../rental/domain/entities";
import { UserEntity } from "../../../user/domain/entities";

export class PaymentEntity {
  constructor(
    public id: number,
    public user: UserEntity,
    public provider: string,
    public provider_payment_id: string,
    public status: string,
    public amount: number,
    public currency: string,
    public metadata: any,
    public rental: RentalEntity,
    public idempotency_key: string,
    public payment_type: string
  ) {}

  public static fromObject(object: { [key: string]: any }): PaymentEntity {
    const {
      id,
      user,
      provider,
      provider_payment_id,
      status,
      amount,
      currency,
      metadata,
      rental,
      idempotency_key,
      payment_type,
    } = object;

    return new PaymentEntity(
      id,
      user,
      provider,
      provider_payment_id,
      status,
      amount,
      currency,
      metadata,
      rental,
      idempotency_key,
      payment_type
    );
  }
}
