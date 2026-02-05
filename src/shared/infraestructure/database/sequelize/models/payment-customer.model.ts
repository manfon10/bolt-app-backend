import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface PaymentCustomerEntityAttributes {
  id: number;
  user_id: number;
  provider: string;
  customer_id: string;
}

type PaymentCustomerCreationAttributes = Partial<PaymentCustomerEntityAttributes>;

class PaymentCustomer extends Model<PaymentCustomerEntityAttributes, PaymentCustomerCreationAttributes> {
  public id!: number;
  public user_id!: number;
  public customer_id!: string;
  public provider!: string;

  static associate(models: { [key: string]: SequelizeModel }) {
    PaymentCustomer.belongsTo(models.User, {
      as: "user",
      foreignKey: "user_id",
    });
  }

  static initModel(sequelize: Sequelize) {
    PaymentCustomer.init(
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
        customer_id: {
          type: DataTypes.STRING,
          allowNull: false,
        },
      },
      {
        sequelize,
        modelName: "PaymentCustomer",
        tableName: "payment_customers",
        paranoid: true,
        timestamps: true,
      }
    );
  }
}

export default PaymentCustomer;
