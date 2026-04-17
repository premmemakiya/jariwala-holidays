"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class enquiry extends Model {
    static associate(models) {}
  }
  enquiry.init(
    {
      enquiry_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      person_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      tour_type: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: 0,
      },
      package: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: 0,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      mobile: {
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
      city: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: 0,
      },
      occupation: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      enquiry_source: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      inquiry_handle_by: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      customer_remark: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      follow_up_handle_by: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      follow_up_handle_datetime: {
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
      modelName: "enquiry",
    }
  );
  return enquiry;
};
