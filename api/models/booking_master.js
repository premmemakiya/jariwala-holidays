"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class booking_master extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  booking_master.init(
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
      tour_date_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      seat_no: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      Passenger_name: {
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
      modelName: "booking_master",
    }
  );
  return booking_master;
};
