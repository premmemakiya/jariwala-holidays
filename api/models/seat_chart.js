"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class seat_chart extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  seat_chart.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      tour_date_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      tour_number: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      booking_date_data: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      tour_date_data: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      booking_person_name: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      booking_person_mno: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      booking_person_mno_2: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      booking_person_email: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      booking_person_address: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      seat_no: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      boarding_place: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      boarding_date: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      boarding_time: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      total_room: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      total_extra_bed: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      total_amount: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      gst: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      gst_rate: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      discount: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      commission: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      extra: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      grand_total: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      advance_amount: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      balance_amount: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      receipt_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      agent_name: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      remark: {
        type: DataTypes.TEXT,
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
      modelName: "seat_chart",
    },
  );
  return seat_chart;
};
