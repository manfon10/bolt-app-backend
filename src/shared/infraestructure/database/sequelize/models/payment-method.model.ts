import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface PaymentMethodEntityAttributes {
  id: number;
  user_id: number;
  provider: string;
  token: string;
  expiration_month: number;
  expiration_year: number;
  last_four_digits: number;
  issuer: string;
  is_default: boolean;
  is_deleted: boolean;
}

type PaymentMethodCreationAttributes = Partial<PaymentMethodEntityAttributes>;

class PaymentMethod extends Model<PaymentMethodEntityAttributes, PaymentMethodCreationAttributes> {
  public id!: number;
  public user_id!: number;
  public provider!: string;
  public token!: string;
  public expiration_month!: number;
  public expiration_year!: number;
  public last_four_digits!: number;
  public issuer!: string;
  public is_default!: boolean;
  public is_deleted!: boolean;

  static associate(models: { [key: string]: SequelizeModel }) {
    PaymentMethod.belongsTo(models.User, {
      as: "user",
      foreignKey: "user_id",
    });

    PaymentMethod.hasOne(models.Payment, {
      as: "payment",
      foreignKey: "payment_method_id",
    });
  }

  static initModel(sequelize: Sequelize) {
    PaymentMethod.init(
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        user_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "users",
            key: "id",
          },
        },
        provider: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        token: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        expiration_month: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        expiration_year: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        last_four_digits: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        issuer: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        is_default: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        is_deleted: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
      },
      {
        sequelize,
        modelName: "PaymentMethod",
        tableName: "payment_methods",
        paranoid: true,
        timestamps: true,
      }
    );
  }
}

export default PaymentMethod;
