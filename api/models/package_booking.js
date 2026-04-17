"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class package_booking extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  package_booking.init(
    {
      package_booking_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      package_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      booking_handle_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      booking_date: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      package_date: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      days: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      package_category: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      vehicles: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      check_in_date: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      diparts_by: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      train_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      flight_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      bus_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      pick_up_date: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      pick_up_time: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      pick_up_station: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      nights: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      meal_plan: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      ac_nonac: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      check_out_date: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      coach_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      drop_date: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      drop_time: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      drop_station: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      customer_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      address: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      mobile_no: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      phone_no: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      total_rooms: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      total_extra_bed: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      remarks: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      couple_seat: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      couple_seat_rate: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      couple_seat_totalamount: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      extraadult_seat: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      extraadult_seat_rate: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      extraadult_seat_totalamount: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      extrachild_seat: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      extrachild_seat_rate: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      extrachild_seat_totalamount: {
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
      modelName: "package_booking",
    }
  );
  return package_booking;
};
