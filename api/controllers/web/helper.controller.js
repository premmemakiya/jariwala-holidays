const config = require("../../config/config.js");
const db = require("../../models");
const User = db.user;
const Role = db.role;
const RoleUser = db.roleUser;
const Permission = db.permission;
const PermissionRole = db.permissionRole;
const { Sequelize } = require("sequelize");
const Op = db.Op;
const foreachExtra = require("foreach-extra");
const moment = require("moment-timezone");
const nodemailer = require("nodemailer");

// Get Roles
exports.getRoles = (req, res) => {
  let whereClause = {};

  if (req.body.user.role.indexOf("Super Admin") !== -1) {
    // Exclude Super Admin role
    whereClause = {
      name: {
        [Op.ne]: "Super Admin",
      },
    };
  }

  Role.findAll({
    where: whereClause,
  })
    .then((roles) => {
      res.send(roles);
    })
    .catch((err) => {
      res.status(500).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};
