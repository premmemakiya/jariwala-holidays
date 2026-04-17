module.exports = (sequelize, Sequelize, DataTypes) => {
    const PushSubscriptions = sequelize.define("push_subscriptions", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        endpoint: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        p256dh: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        auth: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        user_id: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: "0"
        }
    }, {
        tableName: 'push_subscriptions',
        timestamps: true
    });

    return PushSubscriptions;
};
