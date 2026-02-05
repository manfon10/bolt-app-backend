import { PaymentCustomerEntity, PaymentMethodEntity } from "../../../payment/domain/entities";

export class RoleEntity {
  constructor(public id: number, public name: string, public slug: string) {}

  static fromObject(object: { [key: string]: any }): RoleEntity {
    const { id, name, slug } = object;

    return new RoleEntity(id, name, slug);
  }
}

export class UserEntity {
  constructor(
    public id: number,
    public email: string,
    public names: string,
    public surnames: string,
    public last_login: Date | null,
    public google: boolean,
    public password: string,
    public is_active: boolean,
    public verified_email: boolean,
    public device_trusted: boolean,
    public has_default_payment_method: boolean,
    public role: RoleEntity,
    public login_code?: string | null,
    public login_code_expires_at?: Date | null,
    public payment_customers?: PaymentCustomerEntity[],
    public payment_methods?: PaymentMethodEntity[]
  ) {}

  static fromObject(object: { [key: string]: any }): UserEntity {
    const {
      id,
      email,
      names,
      surnames,
      login_code,
      last_login,
      google,
      password,
      is_active,
      verified_email,
      device_trusted,
      login_code_expires_at,
      payment_customers,
      payment_methods,
      has_default_payment_method,
      role,
    } = object;

    return new UserEntity(
      id,
      email,
      names,
      surnames,
      last_login,
      google,
      password,
      is_active,
      verified_email,
      device_trusted,
      has_default_payment_method,
      role,
      login_code,
      login_code_expires_at,
      payment_customers,
      payment_methods
    );
  }
}
