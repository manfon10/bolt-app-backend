import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface BatteryEntityAttributes {
  id: string;
  station_id: number | null;
  serial_number: string;
  actual_total_capacity: number | null;
  charge_percentage: number | null;
  status: number | null;
  line_status: number | null;
  lock_status: number | null;
  return_status: number | null;
  slot_id: number | null;
  is_fast_charging: boolean;
  cycle_count: number;
}

type BatteryCreationAttributes = Partial<BatteryEntityAttributes>;

class Battery extends Model<BatteryEntityAttributes, BatteryCreationAttributes> {
  public id!: number;
  public serial_number!: string;
  public charge_percentage!: number | null;
  public status!: number | null;
  public return_status!: number | null;
  public is_fast_charging!: boolean;
  public cycle_count!: number;
  public station_id!: number | null;

  static associate(models: { [key: string]: SequelizeModel }) {
    Battery.hasMany(models.Rental, { as: "rental", foreignKey: "battery_id" });

    Battery.hasOne(models.Rental, {
      as: "active_rental",
      foreignKey: "battery_id",
      scope: { status: "activa" },
    });

    Battery.belongsTo(models.Station, {
      as: "current_station",
      foreignKey: "station_id",
    });

    Battery.hasMany(models.StationSlot, {
      as: "current_slot",
      foreignKey: "battery_id",
    });
  }

  static initModel(sequelize: Sequelize) {
    Battery.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        serial_number: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        actual_total_capacity: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        charge_percentage: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        slot_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        status: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        line_status: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        lock_status: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        return_status: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        is_fast_charging: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        cycle_count: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        station_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: "stations",
            key: "id",
          },
        },
      },
      {
        sequelize,
        modelName: "Battery",
        paranoid: true,
      }
    );
  }
}

export default Battery;
