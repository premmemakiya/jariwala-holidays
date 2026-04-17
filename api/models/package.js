"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Package extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Package.init(
    {
      package_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      package_type: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      destination_type: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      package_code: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      package_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      package_detail: {
        type: DataTypes.STRING(191),
        allowNull: true,
      },
      page_title: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      meta_keyword: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      meta_description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      included: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      not_included: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      package_terms: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
      is_active: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      image_gujrati: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      image_english: {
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
      modelName: "package",
    }
  );
  return Package;
};
