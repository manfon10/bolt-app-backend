import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface RentalEntityAttributes {
  id: number;
  order_id: string;
  user_id: number | null;
  battery_id: number | null;
  start_station_id: number;
  start_slot: number | null;
  start_time: Date | null;
  end_station_id: number | null;
  end_slot: number | null;
  end_time: Date | null;
  status: string | null;
  cost: number | null;
  is_fast_charging: boolean;
  is_completed: boolean;
}

type RentalCreationAttributes = Partial<RentalEntityAttributes>;

class Rental extends Model<RentalEntityAttributes, RentalCreationAttributes> {
  public id!: number;
  public order_id!: string;
  public user_id!: number | null;
  public battery_id!: number | null;
  public start_station_id!: number;
  public start_slot!: number | null;
  public start_time!: Date | null;
  public end_station_id!: number | null;
  public end_slot!: number | null;
  public end_time!: Date | null;
  public status!: string;
  public cost!: number;
  public is_fast_charging!: boolean;
  public is_completed!: boolean;

  static associate(models: { [key: string]: SequelizeModel }) {
    Rental.belongsTo(models.Battery, { as: "battery", foreignKey: "battery_id" });

    Rental.belongsTo(models.User, {
      as: "user",
      foreignKey: "user_id",
    });

    Rental.belongsTo(models.Station, {
      as: "start_station",
      foreignKey: "start_station_id",
    });

    Rental.belongsTo(models.Station, {
      as: "end_station",
      foreignKey: "end_station_id",
    });

    Rental.hasMany(models.Payment, {
      as: "payments",
      foreignKey: "rental_id",
    });
  }

  static initModel(sequelize: Sequelize) {
    Rental.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        order_id: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        user_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: "users",
            key: "id",
          },
        },
        battery_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: "batteries",
            key: "id",
          },
        },
        start_station_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "stations",
            key: "id",
          },
        },
        start_slot: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        start_time: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        end_station_id: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: "stations",
            key: "id",
          },
        },
        end_slot: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        end_time: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        status: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        cost: {
          type: DataTypes.FLOAT,
          allowNull: true,
        },
        is_fast_charging: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
        is_completed: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
      },
      {
        sequelize,
        modelName: "Rental",
        paranoid: true,
      }
    );
  }
}

export default Rental;
