"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class tourManagement extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  tourManagement.init(
    {
      tour_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      tour_number: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      tour_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      tour_days: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      file_number: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      tour_instruction: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      page_title: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      meta_keyword: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      meta_description: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      image_gujrati: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      image_english: {
        type: DataTypes.TEXT,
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
      underscrored: true,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
      createdAt: "created_at",
      updatedAt: "updated_at",
      modelName: "tour_management",
    }
  );
  return tourManagement;
};
