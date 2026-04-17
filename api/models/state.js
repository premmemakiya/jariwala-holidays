"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class state extends Model {
    static associate(models) {}
  }
  state.init(
    {
      state_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      state_name: {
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
      modelName: "state",
      timestamps: true,
      underscored: true,
      charset: "utf8mb4",
      collate: "utf8mb4_general_ci",
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return state;
};
