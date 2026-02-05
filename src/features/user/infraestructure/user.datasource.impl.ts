import { Sequelize } from "sequelize";

import { AppError } from "../../../shared/domain/errors";

import PaymentCustomer from "../../../shared/infraestructure/database/sequelize/models/payment-customer.model";
import PaymentMethod from "../../../shared/infraestructure/database/sequelize/models/payment-method.model";
import User from "../../../shared/infraestructure/database/sequelize/models/user.model";
import Role from "../../../shared/infraestructure/database/sequelize/models/role.model";

import { CreateUserDto, CreateCustomerDto, UpdateUserDto } from "../application/dtos";

import { UserDatasource } from "../domain/datasources";

import { UserEntity } from "../domain/entities";

export class UserDatasourceImpl implements UserDatasource {
  async countByEmail(email: string): Promise<number> {
    return await User.count({ where: { email } });
  }

  async create(dto: CreateUserDto): Promise<UserEntity> {
    const user = await User.create(dto);

    return UserEntity.fromObject(user);
  }

  async createCustomer(data: CreateCustomerDto): Promise<void> {
    await PaymentCustomer.create(data);
  }

  async findByEmail(email: string): Promise<UserEntity> {
    const user = await User.findOne({
      attributes: [
        "id",
        "email",
        "names",
        "surnames",
        "last_login",
        "is_active",
        "verified_email",
        "login_code",
        "login_code_expires_at",
        [
          Sequelize.literal(`
              CASE
                WHEN EXISTS (
                  SELECT 1 FROM user_devices AS ud 
                    JOIN users AS u ON u.id = ud.user_id 
                  WHERE ud.user_id = "User".id 
                  AND ud.trusted = true
                )
                THEN true
                ELSE false
              END
            `),
          "device_trusted",
        ],
        [
          Sequelize.literal(`
            CASE
              WHEN EXISTS (
                SELECT 1 FROM payment_methods AS pm
                  WHERE pm.user_id = "User".id
                  AND pm.is_default = true
                  AND pm.is_deleted = false
              )
              THEN true
              ELSE false
            END
          `),
          "has_default_payment_method",
        ],
      ],
      include: [{ as: "role", attributes: ["name", "slug"], model: Role }],
      where: { email },
    });

    if (!user) {
      throw AppError.badRequest("El correo electronico no existe.");
    }

    return UserEntity.fromObject(user.dataValues);
  }

  async findById(id: number): Promise<UserEntity> {
    const user = await User.findOne({
      attributes: [
        "id",
        "email",
        "names",
        "surnames",
        "last_login",
        "is_active",
        "verified_email",
        "login_code",
        "login_code_expires_at",
        [
          Sequelize.literal(`
              CASE
                WHEN EXISTS (
                  SELECT 1 FROM user_devices AS ud 
                    JOIN users AS u ON u.id = ud.user_id 
                  WHERE ud.user_id = "User".id 
                  AND ud.trusted = true
                )
                THEN true
                ELSE false
              END
            `),
          "device_trusted",
        ],
      ],
      include: [
        {
          as: "payment_customers",
          attributes: ["customer_id", "provider"],
          model: PaymentCustomer,
        },
        {
          as: "payment_methods",
          attributes: ["id", "token", "provider", "is_default", "issuer", "is_deleted"],
          model: PaymentMethod,
        },
      ],
      where: { id },
    });

    if (!user) {
      throw AppError.badRequest("El usuario no existe");
    }

    return UserEntity.fromObject(user.dataValues);
  }

  async update(id: number, dto: UpdateUserDto): Promise<void> {
    await User.update(dto, { where: { id } });
  }
}
