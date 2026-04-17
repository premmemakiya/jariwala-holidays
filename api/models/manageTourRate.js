"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class tourrate extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  tourrate.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      tour_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      fromdate: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      todate: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      ac_nonac: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      type: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      pricing_type_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      price: {
        type: DataTypes.STRING(191),
        allowNull: false,
        defaultValue: 0,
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
      modelName: "tourrate",
    }
  );
  return tourrate;
};
