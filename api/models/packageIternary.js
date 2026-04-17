"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class package_iternary extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  package_iternary.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      package_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      day_no: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      place: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      iternary: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      night_hold: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      hotel_name: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      index_no: {
        type: DataTypes.STRING(191),
        allowNull: false,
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
      underscrored: true,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
      createdAt: "created_at",
      updatedAt: "updated_at",
      modelName: "package_iternary",
    }
  );
  return package_iternary;
};
