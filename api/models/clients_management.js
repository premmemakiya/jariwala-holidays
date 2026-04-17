"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class clients_management extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  clients_management.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      mobile_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      address: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      is_deleted: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      timestamps: true,
      underscored: true,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
      createdAt: "created_at",
      updatedAt: "updated_at",
      modelName: "clients_management",
    }
  );
  return clients_management;
};
