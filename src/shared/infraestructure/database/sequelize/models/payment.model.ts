import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface PaymentEntityAttributes {
  id: number;
  user_id: number;
  rental_id: number | null;
  provider: string;
  provider_payment_id: string;
  payment_method_id: number;
  status: string;
  amount: number;
  currency: string;
  metadata: string | null;
  idempotency_key: string | null;
  event_id: string | null;
  payment_type: string | null;
}

type PaymentCreationAttributes = Partial<PaymentEntityAttributes>;

class Payment extends Model<PaymentEntityAttributes, PaymentCreationAttributes> {
  public id!: number;
  public user_id!: number;
  public rental_id!: number;
  public provider!: string;
  public provider_payment_id!: number;
  public status!: string;
  public amount!: number;
  public currency!: string;
  public metadata!: string | null;
  public idempotency_key!: string | null;

  static associate(models: { [key: string]: SequelizeModel }) {
    Payment.belongsTo(models.User, {
      as: "user",
      foreignKey: "user_id",
    });

    Payment.belongsTo(models.Rental, {
      as: "rental",
      foreignKey: "rental_id",
    });

    Payment.belongsTo(models.PaymentMethod, {
      as: "payment_method",
      foreignKey: "payment_method_id",
    });
  }

  static initModel(sequelize: Sequelize) {
    Payment.init(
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
        rental_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: "rentals",
            key: "id",
          },
        },
        payment_method_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "payment_methods",
            key: "id",
          },
        },
        provider: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        provider_payment_id: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        status: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        amount: {
          type: DataTypes.DECIMAL(10, 2),
          allowNull: false,
        },
        currency: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        metadata: {
          type: DataTypes.JSONB,
          allowNull: true,
        },
        idempotency_key: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        event_id: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        payment_type: {
          type: DataTypes.STRING,
          allowNull: true,
        },
      },
      {
        sequelize,
        modelName: "Payment",
        tableName: "payments",
        paranoid: true,
        timestamps: true,
      }
    );
  }
}

export default Payment;
