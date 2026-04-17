'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class RoleUser extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    RoleUser.init({
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                  model: 'users', // name of Target model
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
        modelName: 'role_user',
    });
    return RoleUser;
};