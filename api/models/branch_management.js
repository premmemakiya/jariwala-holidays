"use strict";
const { Model } = require("sequelize");
var bcrypt = require("bcryptjs");

module.exports = (sequelize, DataTypes) => {
  class branchManagement extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  branchManagement.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      branch_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      city_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },
      contact_person: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      phone: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      mobile: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      email: {
        type: DataTypes.STRING(191),
        allowNull: true,
        defaultValue: null,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      opening_balance: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
      // is_active: {
      //   type: DataTypes.INTEGER,
      //   allowNull: false,
      //   defaultValue: 0,
      // },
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
      modelName: "branch_management",
    }
  );
  return branchManagement;
};
