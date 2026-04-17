"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Permission extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Permission.init(
    {
      name: {
        type: DataTypes.STRING(191),
        allowNull: false,
        unique: true,
      },
      display_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      module_name: {
        type: DataTypes.STRING(191),
        allowNull: false,
      },
      module_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        references: {
          model: "modules", // name of Target model
          key: "id", // key in Target model that we're referencing
        },
      },
    },
    {
      sequelize,
      timestamps: true,
      underscored: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      modelName: "permissions",
    },
  );
  return Permission;
};
