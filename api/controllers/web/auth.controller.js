var bcrypt = require("bcryptjs");
const { Validator } = require("node-input-validator");
var jwt = require("jsonwebtoken");
const config = require("../../config/config.js");
const db = require("../../models");
const User = db.user;
const Role = db.role;
const RoleUser = db.roleUser;
const Permission = db.permission;
const PermissionRole = db.permissionRole;
const Op = db.Op;
var session = require("express-session");
const nodemailer = require("nodemailer");
const UserMinistry = db.userministry;
const UserAlertMinistry = db.useralertministry;
const Alert = db.alert;

// activity logs
const activityLogger = require("./activitylogs.controller");

const NodeCache = require("node-cache");
const myCache = new NodeCache({
  stdTTL: config.SESSION_TIME,
  checkperiod: 600,
});

// Login
exports.login = async (req, res) => {
  const data = req.body;
  const v = new Validator(req.body, {
    username: "required",
    password: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  User.findOne({
    where: {
      is_deleted: 0,
      [Op.or]: [{ email: data.username }, { username: data.username }],
    },
    include: [
      {
        model: Role,
        as: "roles", // check association name
        attributes: ["id", "name"],
      },
    ],
  })
    .then(async (user) => {
      if (user) {
        if (user.is_active == 1) {
          var result = await bcrypt.compare(data.password, user.password);
          if (result) {
            var expiresIn = config.SESSION_TIME;
            var token = jwt.sign({ id: user.id }, config.JWT_SECRET, {
              expiresIn: expiresIn,
            });

            let roleName = null;

            if (user.roles && user.roles.length > 0) {
              roleName = user.roles[0].name;
            }

            // activity logger - Removed as per user request
            // activityLogger.recordLog(user.id, "Auth", "LOGIN", `User ${user.username} logged into the system`, req);
            res.send({ token: token, role: roleName });
          } else {
            res.status(300).send({
              error: { message: "Wrong Password." },
            });
          }
        } else {
          res.status(300).send({
            error: { message: "Your account is not active." },
          });
        }
      } else {
        res.status(300).send({
          error: { message: "Username/Email not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get Loggedin User Info
exports.loggedin = async (req, res) => {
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
        res.status(401).send({
          error: { message: err.message || "Something went wrong" },
        });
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

              await userResult.dataValues.roles.forEach((role) => {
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
      }
    });
  }
};

// Change Password
exports.changePassword = async (req, res) => {
  const data = req.body;
  const v = new Validator(req.body, {
    old_password: "required",
    password: "required",
  });
  const matched = await v.check();

  if (!matched) {
    return res.status(300).send(v.errors);
  } else {
    User.findByPk(req.body.user.id)
      .then(async (user) => {
        var result = await bcrypt.compare(data.old_password, user.password);
        if (result) {
          const salt = await bcrypt.genSaltSync(10, "a");
          user.password = await bcrypt.hashSync(data.password, salt);
          user
            .save()
            .then((data) => {
              res.send({ message: "Password changed successfully!" });
            })
            .catch((err) => {
              res.status(300).send({
                error: { message: err.message || "Something went wrong" },
              });
            });
        } else {
          res.status(300).send({
            error: { message: "Wrong old Password." },
          });
        }
      })
      .catch((err) => {
        res.status(300).send({
          error: { message: err.message || "Something went wrong" },
        });
      });
  }
};

// Generate random string
function makeid(length) {
  var result = "";
  var characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  var charactersLength = characters.length;
  for (var i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

// Forgot Password
exports.forgotPassword = async (req, res) => {
  const data = req.body;
  const v = new Validator(req.body, {
    email: "required",
  });
  const matched = await v.check();

  if (!matched) {
    return res.status(300).send(v.errors);
  } else {
    User.findOne({
      where: { email: data.email },
    })
      .then(async (userResult) => {
        if (userResult) {
          var password = makeid(8);

          const salt = await bcrypt.genSaltSync(10, "a");
          userResult.password = await bcrypt.hashSync(password, salt);
          userResult
            .save()
            .then((data) => {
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
                userResult.first_name +
                " " +
                userResult.last_name +
                ", </p>" +
                "<br>" +
                "<br>" +
                "<p>We have reset your account password. Please login with the help of the following details,</p>" +
                "<br>" +
                "<p><b>URL:</b> " +
                config.SERVER_PATH +
                "</p>" +
                "<p><b>Email:</b> " +
                userResult.email +
                "</p>" +
                "<p><b>Username:</b> " +
                userResult.username +
                "</p>" +
                "<p><b>Password:</b> " +
                password +
                "</p>" +
                "<br>";

              var mailOptions = {
                from:
                  config.EMAIL_FROM_NAME +
                  "<" +
                  config.EMAIL_FROM_ADDRESS +
                  ">",
                to: userResult.email,
                subject: "Forgot Password",
                html: Message,
              };

              transporter.sendMail(mailOptions, function (error, info) {
                if (error) {
                  res.status(300).send({
                    error: {
                      message: "Something went wrong while sending an email.",
                    },
                  });
                } else {
                  res.send({
                    message: "Please check your email for new password.",
                  });
                }
              });
            })
            .catch((err) => {
              res.status(300).send({
                error: { message: err.message || "Something went wrong" },
              });
            });
        } else {
          res.status(300).send({
            error: { message: "Email address not found." },
          });
        }
      })
      .catch((err) => {
        res.status(300).send({
          error: { message: err.message || "Something went wrong" },
        });
      });
  }
};

// impersonate
exports.impersonate = async (req, res) => {
  const data = req.body;
  const v = new Validator(req.body, {
    userId: "required",
  });

  const matched = await v.check();

  if (!matched) {
    return res.status(300).send(v.errors);
  }

  User.findOne({
    where: {
      is_deleted: 0,
      id: data.userId,
    },
  })
    .then(async (user) => {
      if (user) {
        var expiresIn = config.SESSION_TIME;

        var token = jwt.sign({ id: user.id }, config.JWT_SECRET, {
          expiresIn: expiresIn,
        });

        var ip =
          req.headers["x-forwarded-for"] ||
          req.connection.remoteAddress ||
          req.socket.remoteAddress ||
          (req.connection.socket ? req.connection.socket.remoteAddress : null);

        captureUserAudit(
          ip,
          req.headers.host,
          req.headers["user-agent"],
          user.email,
          user.id,
          "WEB",
          "IMPERSONATE LOGIN",
          3,
          req.body.user.id,
        );

        // myCache.set( "impersonate_token", req.headers.authorization, config.SESSION_TIME );
        res.send({ token: token });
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

// Logout
exports.logout = async (req, res) => {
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
    // app.set('trust proxy', 1)
    req.session.destroy((err) => {
      if (err) {
        res.status(300).send({
          error: { message: err.message || "Something went wrong" },
        });
      } else {
        // activity logger - Removed as per user request
        // const userId = req.body && req.body.user ? req.body.user.id : "System";
        // activityLogger.recordLog(userId, "Auth", "LOGOUT", "User logged out", req);
        res.send({ message: "Logged out successfully." });
      }
    });
  }
};

// Refresh Token
exports.refreshToken = async (req, res) => {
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
        res.status(401).send({
          error: { message: err.message || "Something went wrong" },
        });
      } else {
        // We ensure that a new token is not issued until enough time has elapsed
        // In this case, a new token will only be issued if the old token is within
        // 1800 seconds (30 minutes) of expiry. Otherwise, return a bad request status
        const nowUnixSeconds = Math.round(Number(new Date()) / 1000);
        var timeRemaining = parseInt(user.exp - nowUnixSeconds);
        var refreshTime = parseInt(config.REFRESH_BEFORE_TIME);

        if (timeRemaining > refreshTime) {
          res.status(300).send({
            error: {
              message: "More than " + refreshTime / 60 + " minutes remaining",
            },
          });
        } else {
          var expiresIn = parseInt(config.SESSION_TIME);
          var token = jwt.sign({ id: user.id }, config.JWT_SECRET, {
            expiresIn: expiresIn,
          });
          res.send({ token: token });
        }
      }
    });
  }
};
