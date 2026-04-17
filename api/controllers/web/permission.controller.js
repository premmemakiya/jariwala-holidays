var bcrypt = require("bcryptjs");
const { Validator } = require("node-input-validator");
var jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const config = require("../../config/config.js");
const db = require("../../models");
const User = db.user;
const Role = db.role;
const RoleUser = db.roleUser;
const Permission = db.permission;
const PermissionRole = db.permissionRole;
const Module = db.module;
const Op = db.Op;

// Get Roles For Assign Permissions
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

// Get Role Permissons
exports.getRolePermissions = async (req, res) => {
  Module.findAll({
    where: {
      name: { [Op.ne]: "Roles" },
    },
  })
    .then(async (modules) => {
      if (modules) {
        var moduleProm = new Promise((resolve, reject) => {
          modules.forEach((moduleRow, index, array) => {
            Permission.findAll({
              where: {
                module_id: moduleRow.dataValues.id,
              },
            })
              .then(async (permissions) => {
                if (permissions) {
                  var tempPermissions = [];
                  await permissions.forEach((permissionRow) => {
                    tempPermissions.push({
                      id: permissionRow.dataValues.id,
                      name: permissionRow.dataValues.name,
                      display_name: permissionRow.dataValues.display_name,
                      module_name: permissionRow.dataValues.module_name,
                      module_id: permissionRow.dataValues.module_id,
                    });
                  });

                  moduleRow.dataValues.permissions = tempPermissions;
                }

                if (index === array.length - 1) {
                  resolve();
                }
              })
              .catch((err) => {
                if (index === array.length - 1) {
                  resolve();
                }
              });
          });
        });

        moduleProm
          .then(() => {
            PermissionRole.findAll({
              where: {
                role_id: req.params.roleId,
              },
            })
              .then(async (permissionResult) => {
                if (permissionResult) {
                  await modules.forEach(async (moduleRow) => {
                    await moduleRow.dataValues.permissions.forEach(
                      async (modulePermission) => {
                        modulePermission.isChecked = false;
                        await permissionResult.forEach(async (permission) => {
                          if (
                            permission.dataValues.permission_id ==
                            modulePermission.id
                          ) {
                            modulePermission.isChecked = true;
                          }
                        });
                      }
                    );
                  });

                  res.send(modules);
                } else {
                  res.status(300).send({
                    error: { message: "Permissions not found." },
                  });
                }
              })
              .catch((err) => {
                res.status(300).send({
                  error: { message: err.message || "Something went wrong" },
                });
              });
          })
          .catch((err) => {
            res.status(300).send({
              error: { message: err.message || "Something went wrong" },
            });
          });
      } else {
        res.status(300).send({
          error: { message: "Module not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Add Permission To Role
exports.addPermission = async (req, res) => {
  const data = req.body;

  const v = new Validator(data, {
    role_id: "required",
    permission_id: "required",
  });

  const matched = await v.check();

  if (!matched) {
    return res.status(300).send(v.errors);
  }

  PermissionRole.create({
    permission_id: data.permission_id,
    role_id: data.role_id,
  })
    .then(function (addedPermission) {
      if (addedPermission) {
        res.send({ message: "Permission has been added successfully." });
      } else {
        res.status(300).send({
          error: { message: "Something went wrong, Please try again." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Add All Permission To Role
exports.addAllPermissions = (req, res) => {
  PermissionRole.destroy({
    where: {
      role_id: req.params.roleId,
    },
  })
    .then(function (removedPermissions) {
      Permission.findAll()
        .then(async (permissions) => {
          if (permissions) {
            var permissionProm = new Promise((resolve, reject) => {
              permissions.forEach((permissionRow, index, array) => {
                PermissionRole.create({
                  permission_id: permissionRow.dataValues.id,
                  role_id: req.params.roleId,
                }).catch((err) => {
                  res.status(300).send({
                    error: { message: err.message || "Something went wrong" },
                  });
                });

                if (index === array.length - 1) {
                  resolve();
                }
              });
            });

            permissionProm
              .then(() => {
                res.send({
                  message: "All permissions has been added successfully.",
                });
              })
              .catch((err) => {
                res.status(300).send({
                  error: { message: err.message || "Something went wrong" },
                });
              });
          }
        })
        .catch((err) => {
          res.status(300).send({
            error: { message: err.message || "Something went wrong" },
          });
        });
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Delete Permission Drom Role
exports.removePermission = (req, res) => {
  PermissionRole.destroy({
    where: {
      permission_id: req.params.permissionId,
      role_id: req.params.roleId,
    },
  })
    .then(function (removedPermission) {
      if (removedPermission) {
        res.send({ message: "Permission has been removed successfully." });
      } else {
        res.status(300).send({
          error: { message: "Something went wrong, Please try again." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Delete All Permission From Role
exports.removeAllPermissions = (req, res) => {
  PermissionRole.destroy({
    where: {
      role_id: req.params.roleId,
    },
  })
    .then(function (removedPermissions) {
      if (removedPermissions) {
        res.send({ message: "All permissions has been removed successfully." });
      } else {
        res.status(300).send({
          error: { message: "Something went wrong, Please try again." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};
