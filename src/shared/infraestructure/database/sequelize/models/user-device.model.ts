import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface DiviceEntityAttributes {
  id: number;
  user_id: number;
  device_id: string;
  device_type: string;
  device_os: string;
  device_os_version: string;
  ip_address: string;
  location: string;
  device_token: string;
  latitude: string;
  longitude: string;
  trusted: boolean;
  validation_code: string | null;
  next_validation_code_send_at: Date | null;
}

type DeviceCreationAttributes = Partial<DiviceEntityAttributes>;

class UserDevice extends Model<DiviceEntityAttributes, DeviceCreationAttributes> {
  public id!: number;
  public user_id!: number;
  public device_id!: string;
  public device_type!: string;
  public device_os!: string;
  public device_os_version!: string;
  public ip_address!: string;
  public location!: string;
  public device_token!: string;
  public latitude!: string;
  public longitude!: string;
  public trusted!: boolean;
  public validation_code!: boolean | null;
  public next_validation_code_send_at!: Date | null;

  static associate(models: { [key: string]: SequelizeModel }) {
    UserDevice.belongsTo(models.User, {
      as: "user",
      foreignKey: "user_id",
    });
  }

  static initModel(sequelize: Sequelize) {
    UserDevice.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        user_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "users",
            key: "id",
          },
          onUpdate: "CASCADE",
          onDelete: "CASCADE",
        },
        device_id: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        device_type: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        device_os: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        device_os_version: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        ip_address: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        location: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        device_token: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        latitude: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        longitude: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        trusted: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        validation_code: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        next_validation_code_send_at: {
          type: DataTypes.DATE,
          allowNull: true,
        },
      },
      {
        sequelize,
        modelName: "UserDevice",
        paranoid: true,
      }
    );
  }
}

export default UserDevice;
