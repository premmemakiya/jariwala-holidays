const db = require("../../models");
const Logs = db.Logs;
const { Validator } = require("node-input-validator");
const Op = db.Op;

// Get All logs
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        user_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        controller: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        action: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        ip_address: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        comment: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        browser_detail: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        branch_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "user_id";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "user_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "controller";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "action";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "ip_address";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "comment";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "browser_detail";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "branch_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  Logs.findAll({
    where: {
      is_deleted: 0,
      [Op.or]: whereOrStatement,
    },
    attributes: [
      "id",
      "user_id",
      "controller",
      "action",
      "ip_address",
      "comment",
      "browser_detail",
      "branch_id",
    ],
    order: [[orderColumn, order]],
    offset: req.body.start,
    limit: req.body.length,
    subQuery: false,
  })
    .then(async (logs) => {
      Logs.count({
        where: {
          is_deleted: 0,
          [Op.or]: whereOrStatement,
        },
      })
        .then(async (counts) => {
          res.send({
            data: logs,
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
  Logs.findAll({
    attributes: [
      "id",
      "user_id",
      "controller",
      "action",
      "ip_address",
      "comment",
      "browser_detail",
      "branch_id",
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

// Get Single logs Detail
exports.findDetail = (req, res) => {
  Logs.findByPk(req.params.id)
    .then(async (logsResult) => {
      if (logsResult) {
        res.send(logsResult);
      } else {
        res.status(300).send({
          error: { message: "logs not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

//-------------------------- Create logs--------------------
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    user_id: "required",
    controller: "required",
    action: "required",
    ip_address: "required",
    comment: "required",
    browser_detail: "required",
    branch_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  Logs.findOne({
    where: {
      user_id: data.user_id,
      is_deleted: 0,
    },
  })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "user_id already in use!" },
        });
      } else {
        Logs.create({
          user_id: data.user_id,
          controller: data.controller,
          action: data.action,
          ip_address: data.ip_address,
          comment: data.comment,
          browser_detail: data.browser_detail,
          branch_id: data.branch_id,
        })
          .then(function (addedlogs) {
            if (addedlogs) {
              res.send({
                message: "logs has been added successfully.",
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

// Get Single logs
exports.findOne = (req, res) => {
  Logs.findByPk(req.params.id)
    .then((logsResult) => {
      if (logsResult) {
        res.send(logsResult);
      } else {
        res.status(300).send({
          error: { message: "logs not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

//------------------------ Update logs-----------------
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    user_id: "required",
    controller: "required",
    action: "required",
    ip_address: "required",
    comment: "required",
    browser_detail: "required",
    branch_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  Logs.findByPk(req.params.id)
    .then((existlogs) => {
      if (!existlogs) {
        res.status(300).send({
          error: { message: "logs not Found" },
        });
      } else {
        existlogs
          .update({
            user_id: data.user_id,
            controller: data.controller,
            action: data.action,
            ip_address: data.ip_address,
            comment: data.comment,
            browser_detail: data.browser_detail,
            branch_id: data.branch_id,
          })
          .then(function (updatedlogs) {
            if (updatedlogs) {
              if (updatedlogs) {
                res.send({
                  message: "logs has been updated successfully.",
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

// Delete logs
exports.delete = (req, res) => {
  Logs.findByPk(req.params.id)
    .then((logs) => {
      if (!logs) {
        res.status(300).send({
          error: { message: "logs not Found" },
        });
      } else {
        logs
          .update({
            is_deleted: 1,
          })
          .then(function (updatedlogs) {
            if (updatedlogs) {
              res.send({
                message: "logs has been deleted successfully.",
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
