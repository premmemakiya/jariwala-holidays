"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class da_sheet extends Model {
    static associate(models) {}
  }
  da_sheet.init(
    {
      sheet_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      date: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      transaction_type: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      // tour: {
      //   type: DataTypes.STRING(191),
      //   allowNull: false,
      // },
      amount: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      branch: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      remark: {
        type: DataTypes.TEXT,
        allowNull: false,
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
      modelName: "da_sheet",
    }
  );
  return da_sheet;
};
