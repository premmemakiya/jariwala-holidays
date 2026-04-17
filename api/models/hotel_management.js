"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class hotelManagement extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  hotelManagement.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      hotel_category: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      hotel_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      city_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      pincode: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      contact_person_1: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      mobile_1: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      phone: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      email: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      kitchen_rate: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      season_rate: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      off_season_rate: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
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
      modelName: "hotel_management",
    }
  );
  return hotelManagement;
};
