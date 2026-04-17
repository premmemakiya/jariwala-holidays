"use strict";
const { Model } = require("sequelize");
var bcrypt = require("bcryptjs");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  User.init(
    {
      first_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      name: {
        type: DataTypes.VIRTUAL,
        get() {
          return `${this.first_name} ${this.last_name}`;
        },
        set(value) {
          throw new Error("Do not try to set the `name` value!");
        },
      },
      username: {
        type: DataTypes.STRING(191),
        allowNull: false,
        unique: true,
      },
      email: {
        type: DataTypes.STRING(191),
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      country: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      state: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      city: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      zip: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      phone: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      receipt_key: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      logo: {
        type: DataTypes.STRING(191),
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
      added_by: {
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
      modelName: "users",
    },
  );
  return User;
};
