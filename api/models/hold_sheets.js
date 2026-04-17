"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class hold_sheets extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  hold_sheets.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      tour_date_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      seat_no: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      hours: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      remark: {
        type: DataTypes.STRING(191),
        allowNull: true,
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
      modelName: "hold_sheets",
    },
  );
  return hold_sheets;
};
