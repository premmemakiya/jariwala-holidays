"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class tourdates extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  tourdates.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      tour_id: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      tour_type: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      ac_nonac: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      dates: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      tour_time: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      tour_manager: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
      cook: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
      bus_travel: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      bus_type: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      seat_no: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      seat_position: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      upper_deck_bus_type: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      upper_deck_seat_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      upper_deck_seat_position: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      bus_number: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      driver_name: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      driver_mobile: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      conductor_name: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      conductor_mobile: {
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
      underscrored: true,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
      createdAt: "created_at",
      updatedAt: "updated_at",
      modelName: "tourdates",
    }
  );
  return tourdates;
};
