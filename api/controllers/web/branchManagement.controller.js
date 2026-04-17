const config = require("../../config/config.js");
const db = require("../../models");
const Op = db.Op;
const branchManagement = db.branchManagement;
const User = db.user;
const RoleUser = db.roleUser;
const { Validator } = require("node-input-validator");
var bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");

// Get All branchManagement
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        branch_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },

      {
        city_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        address: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_person: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        phone: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        mobile: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        email: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        user_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        opening_balance: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "branch_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "branch_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "city_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "address";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "contact_person";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "phone";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "mobile";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "user_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "email";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "opening_balance";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  branchManagement
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "branch_name",
        "city_id",
        "address",
        "contact_person",
        "phone",
        "mobile",
        "email",
        "user_id",
        "opening_balance",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (branchmanagement) => {
      branchManagement
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: branchmanagement,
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

exports.getAllDetails = (req, res) => {
  branchManagement
    .findAll({
      attributes: [
        "id",
        "branch_name",
        "city_id",
        "address",
        "contact_person",
        "phone",
        "mobile",
        "email",
        "user_id",
        "opening_balance",
      ],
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

// Get Single branchManagement Detail
exports.findDetail = (req, res) => {
  branchManagement
    .findByPk(req.params.id)
    .then(async (branchmanagement) => {
      if (branchmanagement) {
        res.send(branchmanagement);
      } else {
        res.status(300).send({
          error: { message: "Branch not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create branchManagement
exports.create = async (req, res) => {
  const data = req.body;

  const v = new Validator(data, {
    branch_name: "required",
    city_id: "required",
    user_id: "required",
    email: "email",
    // address: "required",
    // contact_person: "required",
    // phone: "required",
    // mobile: "required",
    // email: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  branchManagement
    .findOne({
      where: {
        branch_name: data.branch_name,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Branch Name already in use!" },
        });
      } else {
        branchManagement
          .create({
            branch_name: data.branch_name,
            city_id: data.city_id,
            address: data.address,
            contact_person: data.contact_person,
            phone: data.phone,
            mobile: data.mobile,
            email: data.email,
            user_id: data.user_id,
            opening_balance: data.opening_balance,
            //is_active: data.is_active,
          })
          .then(function (addedbranchmanagement) {
            if (addedbranchmanagement) {
              res.send({
                message: "Branch has been added successfully.",
              });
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
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get Single branchManagement
exports.findOne = (req, res) => {
  branchManagement
    .findByPk(req.params.id)
    .then((branchmanagementResult) => {
      if (branchmanagementResult) {
        res.send(branchmanagementResult);
      } else {
        res.status(300).send({
          error: { message: "Branch not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update branchManagement
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    branch_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  branchManagement
    .findByPk(req.params.id)
    .then((existbranchmanagement) => {
      if (!existbranchmanagement) {
        res.status(300).send({
          error: { message: "Branch not Found" },
        });
      } else {
        existbranchmanagement
          .update({
            branch_name: data.branch_name,
            city_id: data.city_id,
            address: data.address,
            contact_person: data.contact_person,
            phone: data.phone,
            mobile: data.mobile,
            email: data.email,
            opening_balance: data.opening_balance,
            //is_active: data.is_active,
          })
          .then(function (updatedbranchmanagement) {
            if (updatedbranchmanagement) {
              if (updatedbranchmanagement) {
                res.send({
                  message: "Branch has been updated successfully.",
                });
              } else {
                res.status(300).send({
                  error: {
                    message: "Something went wrong, Please try again.",
                  },
                });
              }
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

// Delete branchManagement
exports.delete = (req, res) => {
  branchManagement
    .findByPk(req.params.id)
    .then((branchmanagement) => {
      if (!branchmanagement) {
        res.status(300).send({
          error: { message: "Branch not Found" },
        });
      } else {
        branchmanagement
          .update({
            is_deleted: 1,
          })
          .then(function (updatedbranchmanagement) {
            if (updatedbranchmanagement) {
              res.send({
                message: "Branch has been deleted successfully.",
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

// Create user
exports.createbranchuser = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    first_name: "required",
    last_name: "required",
    username: "required",
    email: "required|email",
    password: "required",
    role: "required",
    branch_name: "required",
    city_id: "required",
    user_id: "required",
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
        branchManagement
          .findOne({
            where: { branch_name: data.branch_name },
          })
          .then(async (Branchresult) => {
            if (Branchresult) {
              res.status(300).send({
                error: { message: "Branch Name already in use!" },
              });
            } else {
              User.findOne({
                where: { email: data.email },
              }).then(async (emailResult) => {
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
                    receipt_key: data.receipt_key,
                    is_active: 1,
                    added_by: req.body.user.id,
                  })
                    .then(function (addedUser) {
                      if (addedUser) {
                        RoleUser.create({
                          user_id: addedUser.id,
                          role_id: data.role,
                        });

                        branchManagement
                          .create({
                            branch_name: data.branch_name,
                            city_id: data.city_id,
                            address: data.address,
                            contact_person: data.contact_person,
                            phone: data.phone,
                            mobile: data.mobile,
                            email: data.email,
                            user_id: addedUser.id,
                            opening_balance: data.opening_balance,
                            //is_active: data.is_active,
                          })
                          .then(function (addedbranchmanagement) {
                            if (addedbranchmanagement) {
                              res.send({
                                message:
                                  "Branch and associated user have been added successfully.",
                              });
                            } else {
                              res.status(300).send({
                                error: {
                                  message:
                                    "Something went wrong, Please try again.",
                                },
                              });
                            }
                          })
                          .catch((err) => {
                            res.status(300).send({
                              error: {
                                message: err.message || "Something went wrong",
                              },
                            });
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
                            config.EMAIL_FROM_ADDRESS +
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

                        //res.send({ message: "User has been added successfully." });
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
                        error: {
                          message: err.message || "Something went wrong",
                        },
                      });
                    });
                }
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

// Delete branchManagement and associated user
exports.deletebranchuser = (req, res) => {
  branchManagement
    .findByPk(req.params.id)
    .then((branchmanagement) => {
      if (!branchmanagement) {
        res.status(404).send({
          error: { message: "Branch not Found" },
        });
      } else {
        branchmanagement
          .update({
            is_deleted: 1,
          })
          .then(async function (updatedbranchmanagement) {
            if (updatedbranchmanagement) {
              // Find the associated user
              const user = await User.findOne({
                where: { id: branchmanagement.user_id },
              });
              if (!user) {
                return res.status(404).send({
                  error: { message: "Associated user not found" },
                });
              }
              // Update the user's is_deleted field
              user
                .update({
                  is_deleted: 1,
                })
                .then(() => {
                  res.send({
                    message:
                      "Branch and associated user have been deleted successfully.",
                  });
                })
                .catch((err) => {
                  res.status(500).send({
                    error: {
                      message:
                        err.message ||
                        "Something went wrong while updating the user",
                    },
                  });
                });
            } else {
              res.status(500).send({
                error: { message: "Something went wrong, Please try again." },
              });
            }
          })
          .catch((err) => {
            res.status(500).send({
              error: { message: err.message || "Something went wrong" },
            });
          });
      }
    })
    .catch((err) => {
      res.status(500).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};
