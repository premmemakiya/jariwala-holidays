const { Validator } = require("node-input-validator");
var jwt = require("jsonwebtoken");
const config = require("../config/config.js");
const db = require("../models");
const User = db.user;
const Role = db.role;
const RoleUser = db.roleUser;
const Permission = db.permission;
const PermissionRole = db.permissionRole;
const UserMinistry = db.userministry;
const Op = db.Op;

exports.checkPermission = (passedPermission) => {
  return async (req, res, next) => {
    var data = req.headers;

    const v = new Validator(
      req.headers,
      {
        authorization: "required",
      },
      {
        authorization: "Token is required",
      },
    );

    const matched = await v.check();

    if (!matched) {
      res.status(400).send(v.errors);
    } else {
      jwt.verify(data.authorization, config.JWT_SECRET, (err, user) => {
        if (err) {
          res.status(422).send({
            error: { message: "Your session has expired. Please log back in." },
          });
          // if(err.name == 'TokenExpiredError') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else if(err.name == 'jwt expired') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else if(err.name == 'invalid signature') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else {
          //     res.status(422).send({
          //         error: { message: err.message || "Something went wrong" }
          //     });
          // }
        } else {
          User.findByPk(user.id, {
            attributes: { exclude: ["password"] },

            include: [
              {
                model: Role,
                as: "roles",
                include: [
                  {
                    model: Permission,
                    as: "permissions",
                  },
                ],
              },
            ],
          })

            .then(async (userResult) => {
              if (userResult) {
                var roleIds = [];
                var roleNames = [];
                var permissions = [];

                userResult.dataValues.roles.forEach((role) => {
                  if (roleIds.indexOf(role.dataValues.id) == -1) {
                    roleIds.push(role.dataValues.id);
                  }
                  if (roleNames.indexOf(role.dataValues.name) == -1) {
                    roleNames.push(role.dataValues.name);
                  }

                  role.dataValues.permissions.forEach((permission) => {
                    if (permissions.indexOf(permission.dataValues.name) == -1) {
                      permissions.push(permission.dataValues.name);
                    }
                  });
                });

                userResult.dataValues.role = roleNames;
                userResult.dataValues.role_id = roleIds;
                userResult.dataValues.permission = permissions;

                if (permissions.indexOf(passedPermission) != -1) {
                  req.user = userResult.dataValues;
                  req.body.user = userResult.dataValues;
                  next();
                } else {
                  res.status(401).send({
                    error: { message: "Access Denied" },
                  });
                }
              } else {
                res.status(300).send({
                  error: { message: "User not found." },
                });
              }
            })
            .catch((err) => {
              res.status(300).send({
                error: { message: err.message || "Something went wrong" },
              });
            });
        }
      });
    }
  };
};

exports.checkArrayPermission = (passedPermission) => {
  passedPermission = passedPermission.split(",");
  return async (req, res, next) => {
    var data = req.headers;

    const v = new Validator(
      req.headers,
      {
        authorization: "required",
      },
      {
        authorization: "Token is required",
      },
    );

    const matched = await v.check();

    if (!matched) {
      res.status(400).send(v.errors);
    } else {
      jwt.verify(data.authorization, config.JWT_SECRET, (err, user) => {
        if (err) {
          res.status(422).send({
            error: { message: "Your session has expired. Please log back in." },
          });
          // if(err.name == 'TokenExpiredError') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else if(err.name == 'jwt expired') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else if(err.name == 'invalid signature') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else {
          //     res.status(422).send({
          //         error: { message: err.message || "Something went wrong" }
          //     });
          // }
        } else {
          User.findByPk(user.id, {
            attributes: { exclude: ["password"] },
            include: [
              {
                model: Role,
                as: "roles",
                include: [
                  {
                    model: Permission,
                    as: "permissions",
                  },
                ],
              },
            ],
          })
            .then(async (userResult) => {
              if (userResult) {
                var roleIds = [];
                var roleNames = [];
                var permissions = [];

                userResult.dataValues.roles.forEach((role) => {
                  if (roleIds.indexOf(role.dataValues.id) == -1) {
                    roleIds.push(role.dataValues.id);
                  }
                  if (roleNames.indexOf(role.dataValues.name) == -1) {
                    roleNames.push(role.dataValues.name);
                  }

                  role.dataValues.permissions.forEach((permission) => {
                    if (permissions.indexOf(permission.dataValues.name) == -1) {
                      permissions.push(permission.dataValues.name);
                    }
                  });
                });

                userResult.dataValues.role = roleNames;
                userResult.dataValues.role_id = roleIds;
                userResult.dataValues.permission = permissions;

                var hasPermission = passedPermission.some((perm) =>
                  permissions.includes(perm),
                );

                if (hasPermission) {
                  req.user = userResult.dataValues;
                  req.body.user = userResult.dataValues;
                  next();
                } else {
                  res.status(401).send({
                    error: { message: "Access Denied" },
                  });
                }
              } else {
                res.status(300).send({
                  error: { message: "User not found." },
                });
              }
            })
            .catch((err) => {
              res.status(300).send({
                error: { message: err.message || "Something went wrong" },
              });
            });
        }
      });
    }
  };
};

exports.checkAuth = () => {
  return async (req, res, next) => {
    var data = req.headers;

    const v = new Validator(
      req.headers,
      {
        authorization: "required",
      },
      { authorization: "Token is required" },
    );

    const matched = await v.check();

    if (!matched) {
      res.status(400).send(v.errors);
    } else {
      jwt.verify(data.authorization, config.JWT_SECRET, (err, user) => {
        if (err) {
          res.status(422).send({
            error: { message: "Your session has expired. Please log back in." },
          });
          // if(err.name == 'TokenExpiredError') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else if(err.name == 'jwt expired') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else if(err.name == 'invalid signature') {
          //     res.status(422).send({
          //         error: { message: "Your session has expired. Please log back in." }
          //     });
          // } else {
          //     res.status(422).send({
          //         error: { message: err.message || "Something went wrong" }
          //     });
          // }
        } else {
          User.findByPk(user.id, {
            attributes: { exclude: ["password"] },
            include: [
              {
                model: Role,
                as: "roles",
                include: [
                  {
                    model: Permission,
                    as: "permissions",
                  },
                ],
              },
            ],
          })
            .then(async (userResult) => {
              if (userResult) {
                var roleIds = [];
                var roleNames = [];
                var permissions = [];

                userResult.dataValues.roles.forEach((role) => {
                  if (roleIds.indexOf(role.dataValues.id) == -1) {
                    roleIds.push(role.dataValues.id);
                  }
                  if (roleNames.indexOf(role.dataValues.name) == -1) {
                    roleNames.push(role.dataValues.name);
                  }

                  role.dataValues.permissions.forEach((permission) => {
                    if (permissions.indexOf(permission.dataValues.name) == -1) {
                      permissions.push(permission.dataValues.name);
                    }
                  });
                });

                userResult.dataValues.role = roleNames;
                userResult.dataValues.role_id = roleIds;
                userResult.dataValues.permission = permissions;

                req.body.user = userResult.dataValues;
                req.user = userResult.dataValues;
                next();
              } else {
                res.status(300).send({
                  error: { message: "User not found." },
                });
              }
            })
            .catch((err) => {
              res.status(300).send({
                error: { message: err.message || "Something went wrong" },
              });
            });
        }
      });
    }
  };
};
