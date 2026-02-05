import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface RoleEntityAttributes {
  id: string;
  name: string;
  slug: string;
}

type RoleCreationAttributes = Partial<RoleEntityAttributes>;

class Role extends Model<RoleEntityAttributes, RoleCreationAttributes> {
  public id!: number;
  public name!: string;
  public slug!: string;

  static associate(models: { [key: string]: SequelizeModel }) {
    Role.hasMany(models.User, { as: "user", foreignKey: "role_id" });
  }

  static initModel(sequelize: Sequelize) {
    Role.init(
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
        slug: {
          type: DataTypes.STRING,
          allowNull: true,
        },
      },
      {
        sequelize,
        modelName: "Role",
        paranoid: true,
      }
    );
  }
}

export default Role;
