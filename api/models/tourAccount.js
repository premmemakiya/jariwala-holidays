"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class touraccount extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  touraccount.init(
    {
      id: {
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
      tour_date_id: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },

      amount: {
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
      modelName: "touraccount",
    }
  );
  return touraccount;
};
