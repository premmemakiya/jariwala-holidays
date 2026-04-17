const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const pricingtype = db.pricingtype;
const { Validator } = require("node-input-validator");

// Get All pricingtype
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }
  var orderColumn = "name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "name";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  pricingtype
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["pricing_type_id", "name"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (pricingType) => {
      pricingtype
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: pricingType,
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
  pricingtype
    .findAll({
      attributes: ["pricing_type_id", "name"],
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

// Get Single pricingtype Detail
exports.findDetail = (req, res) => {
  pricingtype
    .findByPk(req.params.pricing_type_id)
    .then(async (pricingtypeResult) => {
      if (pricingtypeResult) {
        res.send(pricingtypeResult);
      } else {
        res.status(300).send({
          error: { message: "Pricing Type not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create pricingtype
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  pricingtype
    .findOne({
      where: {
        name: data.name,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Name already in use!" },
        });
      } else {
        pricingtype
          .create({
            name: data.name,
          })
          .then(function (addedpricingtype) {
            if (addedpricingtype) {
              res.send({
                message: "Pricing Type has been added successfully.",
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

// Get Single pricingtype
exports.findOne = (req, res) => {
  pricingtype
    .findByPk(req.params.pricing_type_id)
    .then((pricingtypeResult) => {
      if (pricingtypeResult) {
        res.send(pricingtypeResult);
      } else {
        res.status(300).send({
          error: { message: "Pricing Type not found." },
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
    name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  pricingtype
    .findByPk(req.params.pricing_type_id)
    .then((existpricingtype) => {
      if (!existpricingtype) {
        res.status(300).send({
          error: { message: "pricingtype not Found" },
        });
      } else {
        existpricingtype
          .update({
            name: data.name,
          })
          .then(function (updatedpricingtype) {
            if (updatedpricingtype) {
              if (updatedpricingtype) {
                res.send({
                  message: "Pricing Type has been updated successfully.",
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
  pricingtype
    .findByPk(req.params.pricing_type_id)
    .then((pricingtype) => {
      if (!pricingtype) {
        res.status(300).send({
          error: { message: "Pricing Type not Found" },
        });
      } else {
        pricingtype
          .update({
            is_deleted: 1,
          })
          .then(function (updatedpricingtype) {
            if (updatedpricingtype) {
              res.send({
                message: "Pricing Type has been deleted successfully.",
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
