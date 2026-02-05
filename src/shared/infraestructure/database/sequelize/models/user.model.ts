import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface UserEntityAttributes {
  id: number;
  email: string;
  names: string;
  surnames: string;
  login_code: string | null;
  login_code_expires_at: Date | null;
  last_login: Date | null;
  google: boolean;
  is_active: boolean;
  verified_email: boolean;
  first_free_rental_used: boolean;
  role_id: number;
}

type UserCreationAttributes = Partial<UserEntityAttributes>;

class User extends Model<UserEntityAttributes, UserCreationAttributes> {
  public id!: number;
  public email!: string;
  public names!: string;
  public surnames!: string;
  public last_login!: Date | null;
  public login_code!: string | null;
  public google!: boolean;
  public verified_email!: boolean;
  public first_free_rental_used!: boolean;
  public is_active!: boolean;
  public login_code_expires_at!: Date | null;
  public role_id!: number;

  static associate(models: { [key: string]: SequelizeModel }) {
    User.hasMany(models.UserDevice, {
      as: "devices",
      foreignKey: "user_id",
    });

    User.hasMany(models.Rental, {
      as: "rentals",
      foreignKey: "user_id",
    });

    User.hasMany(models.Payment, {
      as: "payments",
      foreignKey: "user_id",
    });

    User.hasMany(models.PaymentMethod, {
      as: "payment_methods",
      foreignKey: "user_id",
    });

    User.hasMany(models.PaymentCustomer, {
      as: "payment_customers",
      foreignKey: "user_id",
    });

    User.belongsTo(models.Role, { as: "role", foreignKey: "role_id" });
  }

  static initModel(sequelize: Sequelize) {
    User.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        names: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        surnames: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        last_login: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        login_code: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        login_code_expires_at: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        google: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        verified_email: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        is_active: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        first_free_rental_used: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        role_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: "roles",
            key: "id",
          },
          onUpdate: "CASCADE",
          onDelete: "CASCADE",
        },
      },
      {
        sequelize,
        modelName: "User",
        paranoid: true,
      }
    );
  }
}

export default User;
