"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Logs extends Model {
    static associate(models) {}
  }
  Logs.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      controller: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      action: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      ip_address: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      comment: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      browser_detail: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      branch_id: {
        type: DataTypes.INTEGER,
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
      modelName: "logs",
      timestamps: true,
      underscored: true,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return Logs;
};
