import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface StationEntityAttributes {
  id: number;
  device_id: string;
  device_address: string;
  device_info: string;
  qr_code_number: string;
  status: string;
  signal_strength: number;
  firmware_version: string;
  total_slots: number;
  station_location_id: number | null;
  last_heartbeat: Date;
  qr_code: string | null;
}

type StationCreationAttributes = Partial<StationEntityAttributes>;

class Station extends Model<StationEntityAttributes, StationCreationAttributes> {
  public id!: number;
  public device_id!: string;
  public device_address!: string;
  public device_info!: string;
  public qr_code_number!: string;
  public status!: string;
  public signal_strength!: string;
  public firmware_version!: string;
  public total_slots!: number;
  public station_location_id!: number | null;
  public qr_code!: string | null;
  public last_heartbeat!: Date;

  static associate(models: { [key: string]: SequelizeModel }) {
    Station.belongsTo(models.StationLocation, {
      as: "location",
      foreignKey: "station_location_id",
    });

    Station.hasMany(models.Battery, { as: "batteries", foreignKey: "station_id" });

    Station.hasMany(models.Rental, {
      as: "rentals_starting",
      foreignKey: "start_station_id",
    });

    Station.hasMany(models.StationSlot, {
      as: "slots",
      foreignKey: "station_id",
    });

    Station.hasMany(models.Rental, {
      as: "rentals_ending",
      foreignKey: "end_station_id",
    });
  }

  static initModel(sequelize: Sequelize) {
    Station.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        device_id: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        device_address: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        device_info: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        qr_code_number: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        status: {
          type: DataTypes.STRING,
          allowNull: false,
          defaultValue: "activa",
        },
        signal_strength: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        firmware_version: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        qr_code: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        total_slots: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        station_location_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: "station_locations",
            key: "id",
          },
          onUpdate: "CASCADE",
          onDelete: "CASCADE",
        },
        last_heartbeat: {
          type: DataTypes.DATE,
          allowNull: true,
        },
      },
      {
        sequelize,
        modelName: "Station",
        paranoid: true,
      }
    );
  }
}

export default Station;
