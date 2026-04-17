const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const meal_plan = db.meal_plan;
const { Validator } = require("node-input-validator");

// Get All pricingtype
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        meal_plan: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }
  var orderColumn = "meal_plan";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "meal_plan";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  meal_plan
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["meal_plan_id", "meal_plan"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (meal_plans) => {
      meal_plan
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: meal_plans,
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
  meal_plan
    .findAll({
      attributes: ["meal_plan_id", "meal_plan"],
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

exports.findDetail = (req, res) => {
  meal_plan
    .findByPk(req.params.meal_plan_id)
    .then(async (meal_planResult) => {
      if (meal_planResult) {
        res.send(meal_planResult);
      } else {
        res.status(300).send({
          error: { message: "Meal-Plan not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create meal_plan
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    meal_plan: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  meal_plan
    .findOne({
      where: {
        meal_plan: data.meal_plan,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Meal-Plan already in use!" },
        });
      } else {
        meal_plan
          .create({
            meal_plan: data.meal_plan,
          })
          .then(function (addedmeal_plan) {
            if (addedmeal_plan) {
              res.send({
                message: "Meal-Plan has been added successfully.",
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

// Get Single meal_plan
exports.findOne = (req, res) => {
  meal_plan
    .findByPk(req.params.meal_plan_id)
    .then((meal_planResult) => {
      if (meal_planResult) {
        res.send(meal_planResult);
      } else {
        res.status(300).send({
          error: { message: "Meal-Plan not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update pricingtype
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    meal_plan: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  meal_plan
    .findByPk(req.params.meal_plan_id)
    .then((existmeal_plan) => {
      if (!existmeal_plan) {
        res.status(300).send({
          error: { message: "Meal-Plan not Found" },
        });
      } else {
        existmeal_plan
          .update({
            meal_plan: data.meal_plan,
          })
          .then(function (updatedmeal_plan) {
            if (updatedmeal_plan) {
              if (updatedmeal_plan) {
                res.send({
                  message: "Meal-Plan has been updated successfully.",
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

// Delete pricingtype
exports.delete = (req, res) => {
  meal_plan
    .findByPk(req.params.meal_plan_id)
    .then((meal_plan) => {
      if (!meal_plan) {
        res.status(300).send({
          error: { message: "Meal-Plan not Found" },
        });
      } else {
        meal_plan
          .update({
            is_deleted: 1,
          })
          .then(function (updatedmeal_plan) {
            if (updatedmeal_plan) {
              res.send({
                message: "Meal-Plan has been deleted successfully.",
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
