"use strict";

var fs = require("fs");
var path = require("path");
// var Sequelize = require('sequelize');
const { Sequelize, DataTypes, Op } = require("sequelize");
var basename = path.basename(module.filename);
var env = process.env.NODE_ENV || "development";
var config = require("../config/config.js");
var db = {};

var sequelize = new Sequelize(
  config.db.DB_NAME,
  config.db.DB_USER,
  config.db.DB_PASS,
  {
    host: config.db.DB_HOST,
    port: config.db.DB_PORT,
    dialect: config.db.dialect,
    operatorsAliases: 0,
    timezone: "+05:30",
    charset: "utf8mb4",
    collate: "utf8mb4_general_ci",
    // charset: 'utf8',
    // collate: 'utf8_general_ci',

    logging: false,
    // logging: true,

    poll: {
      max: config.db.pool.max,
      min: config.db.pool.min,
      acquire: config.db.pool.acquire,
      idle: config.db.pool.idle,
    },
  },
);

db.Sequelize = Sequelize;
db.Op = Op;
db.sequelize = sequelize;

// Primary

db.user = require("./user.js")(sequelize, Sequelize, DataTypes);
db.role = require("./role.js")(sequelize, Sequelize, DataTypes);
db.roleUser = require("./roleuser.js")(sequelize, Sequelize, DataTypes);
db.module = require("./module.js")(sequelize, Sequelize, DataTypes);
db.permission = require("./permission.js")(sequelize, Sequelize, DataTypes);
db.permissionRole = require("./permissionrole.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.TourType = require("./tourtype.js")(sequelize, Sequelize, DataTypes);
db.Logs = require("./logs.js")(sequelize, Sequelize, DataTypes);
db.branchManagement = require("../models/branch_management.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.busTypeManagement = require("../models/bustype_management.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.tourManagement = require("../models/tour_management.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.hotelManagement = require("../models/hotel_management.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.bordingMaster = require("../models/bording_Master.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.cities = require("../models/cities.js")(sequelize, Sequelize, DataTypes);
db.instructionManagement = require("../models/instruction.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.transactionType = require("../models/transaction_type.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.tour_route = require("../models/tour_rout.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.tour_iternary = require("../models/tourIternary.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.tourdates = require("../models/tourDates.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.touraccount = require("../models/tourAccount.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.pricingtype = require("../models/pricingtype.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.tourrate = require("../models/manageTourRate.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.tour_manager = require("../models/tour_managers.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.cook = require("../models/cook.js")(sequelize, Sequelize, DataTypes);
db.state = require("../models/state.js")(sequelize, Sequelize, DataTypes);
db.seat_chart = require("../models/seat_chart.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.booking_master = require("../models/booking_master.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.vehicle = require("../models/vehicle.js")(sequelize, Sequelize, DataTypes);
db.meal_plan = require("../models/meal_plan.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.package = require("../models/package.js")(sequelize, Sequelize, DataTypes);
db.enquiry = require("../models/enquiry.js")(sequelize, Sequelize, DataTypes);
db.package_booking = require("../models/package_booking.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.package_image = require("../models/package_image.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.da_sheet = require("../models/da_sheet.js")(sequelize, Sequelize, DataTypes);
db.package_iternary = require("../models/packageIternary.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.package_rate = require("../models/packageRate.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.termAndConditions = require("../models/termsAndCondition.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.destination_type = require("../models/destination_type.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.tourPaymentData = require("../models/tourPaymentData.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.packagePaymentData = require("../models/packagePaymentData.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.clients_management = require("../models/clients_management.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.clients_booking_data = require("../models/clients_booking_data.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.hold_sheets = require("../models/hold_sheets.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.booking_pricing = require("../models/booking_pricing.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.booking_extra_child = require("../models/booking_extra_child.js")(
  sequelize,
  Sequelize,
  DataTypes,
);

db.receipt_note = require("../models/receipt_note.js")(
  sequelize,
  Sequelize,
  DataTypes,
);

db.activity_logs = require("./activityLogs.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.notifications = require("./notifications.js")(
  sequelize,
  Sequelize,
  DataTypes,
);
db.push_subscriptions = require("./pushSubscriptions.js")(
  sequelize,
  Sequelize,
  DataTypes,
);

db.lock_seats = require("./lock_seats.js")(sequelize, Sequelize, DataTypes);

db.user.belongsToMany(db.role, {
  through: db.roleUser,
  foreignKey: "user_id",
  otherKey: "role_id",
});

db.role.belongsToMany(db.user, {
  through: db.roleUser,
  foreignKey: "role_id",
  otherKey: "user_id",
});

db.role.belongsToMany(db.permission, {
  through: db.permissionRole,
  foreignKey: "role_id",
  otherKey: "permission_id",
});

db.permission.belongsToMany(db.role, {
  through: db.permissionRole,
  foreignKey: "permission_id",
  otherKey: "role_id",
});

db.cities.belongsTo(db.state, {
  foreignKey: "state_id",
  targetKey: "state_id",
  as: "state",
});

db.state.hasMany(db.cities, {
  foreignKey: "state_id",
  sourceKey: "state_id",
  as: "cities",
});

db.booking_master.belongsTo(db.seat_chart, {
  foreignKey: "tour_date_id",
  targetKey: "tour_date_id",
  as: "seat_chart",
});

db.seat_chart.hasMany(db.booking_master, {
  foreignKey: "tour_date_id",
  sourceKey: "tour_date_id",
  as: "booking_master",
});
db.clients_management.hasMany(db.clients_booking_data, {
  foreignKey: "client_id",
  as: "bookings",
});
db.clients_booking_data.belongsTo(db.clients_management, {
  foreignKey: "client_id",
  as: "client",
});
db.clients_booking_data.belongsTo(db.tourManagement, {
  foreignKey: "tour_id",
  as: "tour",
});

// client_booking_data belongs to package (for package_name)
db.clients_booking_data.belongsTo(db.package, {
  foreignKey: "package_id",
  as: "package",
});

db.seat_chart.hasMany(db.booking_pricing, {
  foreignKey: "seat_chart_id",
  as: "booking_pricing",
});

db.booking_pricing.belongsTo(db.seat_chart, {
  foreignKey: "seat_chart_id",
  as: "seat_chart",
});
db.seat_chart.hasMany(db.booking_extra_child, {
  foreignKey: "seat_chart_id",
  as: "booking_extra_child",
});

db.booking_extra_child.belongsTo(db.seat_chart, {
  foreignKey: "seat_chart_id",
  as: "seat_chart",
});

db.seat_chart.belongsTo(db.tourdates, {
  foreignKey: "tour_date_id",
  as: "tourDate",
});

// tour_date → tour_master
db.tourdates.belongsTo(db.tourManagement, {
  foreignKey: "tour_id",
  as: "tourMaster",
});

// booking_pricing model
db.booking_pricing.belongsTo(db.pricingtype, {
  foreignKey: "pricing_type_id",
  as: "pricingtypes",
});

// pricing_type model
db.pricingtype.hasMany(db.booking_pricing, {
  foreignKey: "pricing_type_id",
  as: "booking_pricings",
});

db.tourPaymentData.belongsTo(db.seat_chart, {
  foreignKey: "booking_data_id",
});

db.seat_chart.hasMany(db.tourPaymentData, {
  foreignKey: "booking_data_id",
});

db.tourPaymentData.belongsTo(db.seat_chart, {
  foreignKey: "booking_data_id",
  as: "bookingData",
});

db.seat_chart.hasMany(db.tourPaymentData, {
  foreignKey: "booking_data_id",
  as: "payments",
});

db.seat_chart.hasMany(db.booking_master, {
  foreignKey: "seat_chart_id",
  as: "passengers",
});

db.seat_chart.hasMany(db.booking_extra_child, {
  foreignKey: "seat_chart_id",
  as: "extraChildren",
});

db.hold_sheets.belongsTo(db.user, {
  foreignKey: "user_id",
  as: "user",
});

db.user.hasMany(db.hold_sheets, {
  foreignKey: "user_id",
});

db.notifications.belongsTo(db.user, {
  foreignKey: "user_id",
  as: "user",
});

db.user.hasMany(db.notifications, {
  foreignKey: "user_id",
  as: "notifications",
});

db.tourdates.hasMany(db.seat_chart, {
  foreignKey: "tour_date_id",
});

db.seat_chart.belongsTo(db.tourdates, {
  foreignKey: "tour_date_id",
});

module.exports = db;
