"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class busTypeManagement extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  busTypeManagement.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      travel_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      owner_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      owner_mobile: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      contact_person: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      contact_person_mobile: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      state_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      city_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      pincode: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: null,
      },
      bus_type: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      bus_capacity: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      seat_position: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      upper_deck_bus_type: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      upper_deck_bus_capacity: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      upper_deck_seat_position: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      bus_rate: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      is_upper_deck: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.INTEGER,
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
      modelName: "bus_type_management",
    }
  );
  return busTypeManagement;
};
