"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class tour_route extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  tour_route.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      route_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      date: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      place: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      hotel_name: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      contact_person: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      contact_no: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      total_room: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      total_night_halt: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      tour_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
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
      underscored: true,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
      createdAt: "created_at",
      updatedAt: "updated_at",
      modelName: "tour_route",
    }
  );
  return tour_route;
};
