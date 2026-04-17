const db = require("../../models");
const state = db.state;
const Op = db.Op;
const { Validator } = require("node-input-validator");

// Get All state
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        state_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }
  var orderColumn = "state_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "state_name";
      order = req.body.order[0].dir.toUpperCase();
    }
  }
  state
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["state_id", "state_name"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (State) => {
      state
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: State,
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
  state
    .findAll({
      attributes: ["state_id", "state_name"],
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

// Get Single state Detail
exports.findDetail = (req, res) => {
  state
    .findByPk(req.params.state_id)
    .then(async (stateResult) => {
      if (stateResult) {
        res.send(stateResult);
      } else {
        res.status(300).send({
          error: { message: "state not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create state
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    state_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  state
    .findOne({
      where: {
        state_name: data.state_name,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "State already in use!" },
        });
      } else {
        state
          .create({
            state_name: data.state_name,
          })
          .then(function (addedstate) {
            if (addedstate) {
              res.send({
                message: "State has been added successfully.",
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

// Get Single state
exports.findOne = (req, res) => {
  state
    .findByPk(req.params.state_id)
    .then((stateResult) => {
      if (stateResult) {
        res.send(stateResult);
      } else {
        res.status(300).send({
          error: { message: "State not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update state
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    state_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  state
    .findByPk(req.params.state_id)
    .then((existstate) => {
      if (!existstate) {
        res.status(300).send({
          error: { message: "State not Found" },
        });
      } else {
        existstate
          .update({
            state_name: data.state_name,
          })
          .then(function (updatedstate) {
            if (updatedstate) {
              if (updatedstate) {
                res.send({
                  message: "State has been updated successfully.",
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

// Delete state
exports.delete = (req, res) => {
  state
    .findByPk(req.params.state_id)
    .then((state) => {
      if (!state) {
        res.status(300).send({
          error: { message: "State not Found" },
        });
      } else {
        state
          .update({
            is_deleted: 1,
          })
          .then(function (updatedstate) {
            if (updatedstate) {
              res.send({
                message: "State has been deleted successfully.",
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
