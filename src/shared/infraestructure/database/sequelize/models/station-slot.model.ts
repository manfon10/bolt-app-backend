import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface StationSlotEntityAttributes {
  id: string;
  charging_status: number;
  occupancy_status: number;
  lock_status: number;
  disable_status: number;
  status: number | null;
  last_updated: Date;
  battery_id: number | null;
  station_id: number;
  slot_id: number;
  slot_version: string | null;
}

type BatteryCreationAttributes = Partial<StationSlotEntityAttributes>;

class StationSlot extends Model<StationSlotEntityAttributes, BatteryCreationAttributes> {
  public id!: number;
  public status!: number;
  public battery_id!: number | null;
  public slot_id!: number;
  public station_id!: number;
  public last_updated!: Date;

  static associate(models: { [key: string]: SequelizeModel }) {
    StationSlot.belongsTo(models.Battery, {
      as: "battery",
      foreignKey: "battery_id",
    });

    StationSlot.belongsTo(models.Station, {
      as: "station",
      foreignKey: "station_id",
    });
  }

  static initModel(sequelize: Sequelize) {
    StationSlot.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        charging_status: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 0,
        },
        occupancy_status: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 0,
        },
        lock_status: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 0,
        },
        disable_status: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 0,
        },
        status: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        slot_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        slot_version: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        last_updated: {
          type: DataTypes.DATE,
          defaultValue: DataTypes.NOW,
          allowNull: false,
        },
        battery_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: "batteries",
            key: "id",
          },
        },
        station_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "stations",
            key: "id",
          },
        },
      },
      {
        sequelize,
        modelName: "StationSlot",
        paranoid: true,
      }
    );
  }
}

export default StationSlot;
