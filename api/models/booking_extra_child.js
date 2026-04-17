"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class booking_extra_child extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  booking_extra_child.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      seat_chart_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      child_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      gender: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      age: {
        type: DataTypes.STRING(191),
        allowNull: true,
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
      modelName: "booking_extra_child",
    }
  );
  return booking_extra_child;
};
