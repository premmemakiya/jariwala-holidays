const db = require("../../models");
const config = require("../../config/config.js");
const termsAndConditions = db.termAndConditions;
const Op = db.Op;
const { Validator } = require("node-input-validator");

// Get All Terms
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        term_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }
  var orderColumn = "term_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "term_name";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  termsAndConditions
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "term_name"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (terms) => {
      termsAndConditions
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: terms,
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
  termsAndConditions
    .findAll({
      attributes: ["id", "term_name", "terms_details"],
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

// Get Single terms Detail
exports.findDetail = (req, res) => {
  termsAndConditions
    .findByPk(req.params.id)
    .then(async (terms) => {
      if (terms) {
        res.send(terms);
      } else {
        res.status(300).send({
          error: { message: "Terms and conditions not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create terms
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    term_name: "required",
    terms_details: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  termsAndConditions
    .findOne({
      where: { terms_details: data.terms_details, is_deleted: 0 },
    })
    .then(async (termsResult) => {
      if (termsResult) {
        res.status(300).send({
          error: { message: "Terms and conditions already in use!" },
        });
      } else {
        termsAndConditions
          .create({
            term_name: data.term_name,
            terms_details: data.terms_details,
          })
          .then(function (addTerms) {
            if (addTerms) {
              res.send({
                message: "Terms and conditions has been added successfully.",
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

// Get Single terms
exports.findOne = (req, res) => {
  termsAndConditions
    .findByPk(req.params.id)
    .then((termsResult) => {
      if (termsResult) {
        res.send(termsResult);
      } else {
        res.status(300).send({
          error: { message: "Terms and conditions not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update terms
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    term_name: "required",
    terms_details: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  termsAndConditions
    .findByPk(req.params.id)
    .then((existTerms) => {
      if (!existTerms) {
        res.status(300).send({
          error: { message: "Terms and condition not Found" },
        });
      } else {
        existTerms
          .update({
            term_name: data.term_name,
            terms_details: data.terms_details,
          })
          .then(function (updatedTerms) {
            if (updatedTerms) {
              if (updatedTerms) {
                res.send({
                  message:
                    "Terms and conditions has been updated successfully.",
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

//------------- Delete terms--------------------
exports.delete = (req, res) => {
  termsAndConditions
    .findByPk(req.params.id)
    .then((termsAndConditions) => {
      if (!termsAndConditions) {
        res.status(300).send({
          error: { message: "Terms and conditions not Found" },
        });
      } else {
        termsAndConditions
          .update({
            is_deleted: 1,
          })
          .then(function (updatedTerms) {
            if (updatedTerms) {
              res.send({
                message: "Terms and conditions has been deleted successfully.",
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
