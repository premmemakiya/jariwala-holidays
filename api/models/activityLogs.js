"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class ActivityLogs extends Model { }
  ActivityLogs.init({
    user_id: DataTypes.STRING,
    action: DataTypes.STRING,
    controller: DataTypes.STRING,
    comment: DataTypes.TEXT,
    ip_address: DataTypes.STRING,
    browser_detail: DataTypes.TEXT
  }, {
    sequelize,
    modelName: "activity_logs",
    tableName: "activity_logs",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    freezeTableName: true
  });
  return ActivityLogs;
};