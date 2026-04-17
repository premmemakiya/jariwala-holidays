'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class PermissionRole extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    PermissionRole.init({
        permission_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'permissions', // name of Target model
                key: 'id', // key in Target model that we're referencing
            },
        },
        role_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'roles', // name of Target model
                key: 'id', // key in Target model that we're referencing
            },
        },
    }, {
        sequelize,
        timestamps: false,
        underscrored: true,
        modelName: 'permission_roles',
    });
    return PermissionRole;
};