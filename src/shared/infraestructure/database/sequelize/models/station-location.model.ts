import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface StationLocationEntityAttributes {
  id: number;
  name: string;
  address: string;
  city: string;
  location_type: string;
  location: {
    type: "Point";
    coordinates: [number, number];
  };
  opening_hours: string;
  status: string;
}

type StationLocationCreationAttributes = Partial<StationLocationEntityAttributes>;

class StationLocation extends Model<StationLocationEntityAttributes, StationLocationCreationAttributes> {
  public id!: number;
  public name!: string;
  public address!: string;
  public location!: number;
  public city!: string;
  public location_type!: string;
  public opening_hours!: string;
  public status!: string;

  static associate(models: { [key: string]: SequelizeModel }) {
    StationLocation.hasMany(models.Station, { as: "stations", foreignKey: "station_location_id" });
  }

  static initModel(sequelize: Sequelize) {
    StationLocation.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        address: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        location: {
          type: DataTypes.GEOMETRY("POINT"),
          allowNull: false,
        },
        city: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        location_type: {
          type: DataTypes.STRING,
          defaultValue: "activa",
          allowNull: false,
        },
        opening_hours: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        status: {
          type: DataTypes.STRING,
          defaultValue: "activa",
          allowNull: false,
        },
      },
      {
        sequelize,
        modelName: "StationLocation",
        paranoid: true,
        indexes: [
          {
            name: "station_location_spatial_idx",
            fields: [sequelize.fn("ST_Transform", sequelize.col("location"), 4326)],
            using: "GIST",
          },
        ],
      }
    );
  }
}

export default StationLocation;
