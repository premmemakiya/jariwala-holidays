"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class packagePaymentData extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  packagePaymentData.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      receipt_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      booking_data_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      date: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      time: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      payment_mode: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      payment_amount: {
        type: DataTypes.STRING(191),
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
      underscrored: true,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
      createdAt: "created_at",
      updatedAt: "updated_at",
      modelName: "packagePaymentData",
    }
  );
  return packagePaymentData;
};
