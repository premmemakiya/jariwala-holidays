'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Module extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    Module.init({
        name: {
            type: DataTypes.STRING(191),
            allowNull: false,
            unique: true,
        },
        display_name: {
            type: DataTypes.STRING(191),
            allowNull: false,
        },
    }, {
        sequelize,
        timestamps: true,
        underscrored: true,
        createdAt: "created_at",
        updatedAt: "updated_at",
        modelName: 'modules',
    });
    return Module;
};