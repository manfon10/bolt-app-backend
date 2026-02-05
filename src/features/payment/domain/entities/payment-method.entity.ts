import { UserEntity } from "../../../user/domain/entities";

export class PaymentMethodEntity {
  constructor(
    public id: number,
    public user: UserEntity,
    public provider: string,
    public token: string,
    public expiration_month: number,
    public expiration_year: number,
    public first_six_digits: number,
    public last_four_digits: number,
    public issuer: string,
    public is_default: boolean,
    public is_deleted: boolean
  ) {}

  public static fromObject(object: { [key: string]: any }): PaymentMethodEntity {
    const {
      id,
      user,
      provider,
      token,
      expiration_month,
      expiration_year,
      first_six_digits,
      last_four_digits,
      issuer,
      is_default,
      is_deleted,
    } = object;

    return new PaymentMethodEntity(
      id,
      user,
      provider,
      token,
      expiration_month,
      expiration_year,
      first_six_digits,
      last_four_digits,
      issuer,
      is_default,
      is_deleted
    );
  }
}

export class PaymentCustomerEntity {
  constructor(public id: number, public customer_id: string, public provider: string) {}

  public static fromObject(object: { [key: string]: any }): PaymentCustomerEntity {
    const { id, customer_id, provider } = object;

    return new PaymentCustomerEntity(id, customer_id, provider);
  }
}
