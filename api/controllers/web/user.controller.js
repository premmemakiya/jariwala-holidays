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
const Op = db.Op;

// Get All User
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        first_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        last_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        email: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        phone: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "first_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "first_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "last_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "email";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "phone";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "username";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  User.findAll({
    where: {
      is_deleted: 0,
      [Op.or]: whereOrStatement,
      "$roles.name$": {
        [Op.not]: "Super Admin",
      },
    },
    attributes: ["id", "first_name", "last_name", "username", "email", "phone"],
    include: [
      {
        model: Role,
        required: false,
      },
    ],
    order: [[orderColumn, order]],
    offset: req.body.start,
    limit: req.body.length,
    subQuery: false,
  })
    .then(async (users) => {
      User.count({
        where: {
          is_deleted: 0,
          [Op.or]: whereOrStatement,
          "$roles.name$": {
            [Op.not]: "Super Admin",
          },
        },
        include: [
          {
            model: Role,
            required: false,
          },
        ],
      })
        .then(async (counts) => {
          res.send({
            data: users,
            total: counts,
            filtercount: counts,
          });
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

exports.findAllUsers = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        first_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        last_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        email: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        phone: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "first_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "first_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "last_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "email";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "phone";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "username";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  User.findAll({
    where: {
      is_deleted: 0,
      [Op.or]: whereOrStatement,
    },
    attributes: ["id", "first_name", "last_name", "username", "email", "phone"],
    include: [
      {
        model: Role,
        required: false,
      },
    ],
    order: [[orderColumn, order]],
    offset: req.body.start,
    limit: req.body.length,
    subQuery: false,
  })
    .then(async (users) => {
      User.count({
        where: {
          is_deleted: 0,
          [Op.or]: whereOrStatement,
        },
        include: [
          {
            model: Role,
            required: false,
          },
        ],
      })
        .then(async (counts) => {
          res.send({
            data: users,
            total: counts,
            filtercount: counts,
          });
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
exports.getAllUsers = (req, res) => {
  User.findAll({
    attributes: ["id", "email", "first_name", "last_name"],
  })
    .then(async (results) => {
      res.send({
        data: results,
      });
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get Single User Detail
exports.findDetail = (req, res) => {
  User.findByPk(req.params.id, {
    attributes: { exclude: ["password"] },
    include: [
      {
        model: Role,
        as: "roles",
      },
    ],
  })
    .then(async (userResult) => {
      if (userResult) {
        var roleIds = [];
        var roleNames = [];
        await userResult.dataValues.roles.forEach((role) => {
          if (roleIds.indexOf(role.dataValues.id) == -1) {
            roleIds.push(role.dataValues.id);
          }
          if (roleNames.indexOf(role.dataValues.name) == -1) {
            roleNames.push(role.dataValues.name);
          }
        });
        userResult.dataValues.role = roleNames;
        userResult.dataValues.role_id = roleIds;
        res.send(userResult);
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
};
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    first_name: "required",
    last_name: "required",
    username: "required",
    email: "required|email",
    password: "required",
    role: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  User.findOne({
    where: { username: data.username },
  })
    .then(async (usernameResult) => {
      if (usernameResult) {
        res.status(300).send({
          error: { message: "Username already in use!" },
        });
      } else {
        User.findOne({
          where: { email: data.email },
        })
          .then(async (emailResult) => {
            if (emailResult) {
              res.status(300).send({
                error: { message: "Email address already in use!" },
              });
            } else {
              const salt = await bcrypt.genSaltSync(10, "a");
              var password = await bcrypt.hashSync(data.password, salt);

              User.create({
                first_name: data.first_name,
                last_name: data.last_name,
                username: data.username,
                email: data.email,
                password: password,
                address: data.address,
                country: data.country,
                state: data.state,
                city: data.city,
                zip: data.zip,
                phone: data.phone,
                logo: req.file ? req.file.path : null,
                receipt_key: data.receipt_key,
                is_active: 1,
              })
                .then(function (addedUser) {
                  if (addedUser) {
                    RoleUser.create({
                      user_id: addedUser.id,
                      role_id: data.role,
                    });

                    var transporter = nodemailer.createTransport({
                      service: config.EMAIL_SERVICE,
                      secure: true, //false
                      port: config.EMAIL_PORT,
                      auth: {
                        user: config.EMAIL_USERNAME,
                        pass: config.EMAIL_PASSWORD,
                      },
                      tls: {
                        rejectUnauthorized: false,
                      },
                    });

                    var Message =
                      "<p>Dear " +
                      data.first_name +
                      " " +
                      data.last_name +
                      ", </p>" +
                      "<br>" +
                      "<br>" +
                      "<p>Here are the details you require to log in to " +
                      config.APP_NAME +
                      ",</p>" +
                      "<br>" +
                      "<p><b>URL:</b> " +
                      config.SERVER_PATH +
                      "</p>" +
                      "<p><b>Email:</b> " +
                      data.email +
                      "</p>" +
                      "<p><b>Username:</b> " +
                      data.username +
                      "</p>" +
                      "<p><b>Password:</b> " +
                      data.password +
                      "</p>" +
                      "<br>";

                    var mailOptions = {
                      from:
                        config.EMAIL_FROM_NAME +
                        "<" +
                        config.EAIL_FROM_ADDRESS +
                        ">",
                      to: data.email,
                      subject: "Account Created",
                      html: Message,
                    };

                    // transporter.sendMail(mailOptions, function (error, info) {
                    //     if (error) {
                    //         res.status(300).send({
                    //             error: { message: error.message || "Something went wrong while sending an email." }
                    //         });
                    //     }
                    //     else {
                    //         res.send({ message: "User has been added successfully." });
                    //     }
                    // })

                    res.send({ message: "User has been added successfully." });
                  } else {
                    res.status(300).send({
                      error: {
                        message: "Something went wrong, Please try again.",
                      },
                    });
                  }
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
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get Single User
exports.findOne = (req, res) => {
  User.findByPk(req.params.id, {
    attributes: { exclude: ["password"] },
    include: [
      {
        model: Role,
        as: "roles",
      },
    ],
  })
    .then((userResult) => {
      if (userResult) {
        userResult.dataValues.roles.forEach((role) => {
          userResult.dataValues.role_id = role.dataValues.id;
          userResult.dataValues.role = role.dataValues.name;
        });
        res.send(userResult);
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
};
// Update User
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    first_name: "required",
    last_name: "required",
    role: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  User.findByPk(req.params.id)
    .then((existUser) => {
      if (!existUser) {
        res.status(300).send({
          error: { message: "User not Found" },
        });
      } else {
        existUser
          .update({
            first_name: data.first_name,
            last_name: data.last_name,
            address: data.address,
            country: data.country,
            state: data.state,
            city: data.city,
            zip: data.zip,
            phone: data.phone,
            logo: req.file ? req.file.path : existUser.logo,
            receipt_key: data.receipt_key,
            is_active: data.is_active,
          })
          .then(function (updatedUser) {
            if (updatedUser) {
              RoleUser.destroy({ where: { user_id: req.params.id } }).then(
                function (deletedUser) {
                  if (deletedUser) {
                    RoleUser.create({
                      user_id: req.params.id,
                      role_id: data.role,
                    });
                    res.send({
                      message: "User has been updated successfully.",
                    });
                  } else {
                    res.status(300).send({
                      error: {
                        message: "Something went wrong, Please try again.",
                      },
                    });
                  }
                },
              );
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
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Delete user
exports.delete = (req, res) => {
  User.findByPk(req.params.id)
    .then((user) => {
      if (!user) {
        res.status(300).send({
          error: { message: "User not Found" },
        });
      } else {
        user
          .update({
            is_deleted: 1,
          })
          .then(function (updatedUser) {
            if (updatedUser) {
              res.send({ message: "User has been deleted successfully." });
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
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get User Profile
exports.findProfile = (req, res) => {
  User.findByPk(req.body.user.id, {
    attributes: { exclude: ["password"] },
    include: [
      {
        model: Role,
        as: "roles",
        attributes: ["id", "name"],
      },
    ],
  })
    .then((userResult) => {
      if (userResult) {
        userResult.dataValues.roles.forEach((role) => {
          userResult.dataValues.role_id = role.dataValues.id;
          userResult.dataValues.role = role.dataValues.name;
        });

        res.send(userResult);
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
};

// Get Edit User Profile
exports.findEditProfile = (req, res) => {
  User.findByPk(req.body.user.id, {
    attributes: { exclude: ["password"] },
  })
    .then((userResult) => {
      if (userResult) {
        res.send(userResult);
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
};

// Update User Profile
exports.updateProfile = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    first_name: "required",
    last_name: "required",
  });

  const matched = await v.check();

  if (!matched) {
    return res.status(300).send(v.errors);
  }

  User.findByPk(req.user.id)
    .then((existUser) => {
      if (!existUser) {
        res.status(300).send({
          error: { message: "User not Found" },
        });
      } else {
        existUser
          .update({
            first_name: data.first_name,
            last_name: data.last_name,
            address: data.address,
            country: data.country,
            state: data.state,
            city: data.city,
            zip: data.zip,
            logo: req.file ? req.file.path : existUser.logo,
            receipt_key: data.receipt_key,
            phone: data.phone,
          })
          .then(function (updatedUser) {
            if (updatedUser) {
              res.send({
                message: "User has been updated successfully.",
                user: updatedUser,
              });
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
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get last inserted user ID
exports.getLastInsertedUserId = (req, res) => {
  User.findOne({
    attributes: ["id"],
    order: [["created_at", "DESC"]],
  })
    .then((user) => {
      if (user) {
        res.send({ userId: user.id });
      } else {
        res.status(300).send({
          error: { message: "No users found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};
