const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const touraccount = db.touraccount;
const { Validator } = require("node-input-validator");

// Get All touraccount
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        transaction_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_date_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },

      {
        amount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        remark: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "date";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "transaction_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "tour_date_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "amount";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "remark";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  touraccount
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "date",
        "transaction_type",
        "tour_date_id",
        "amount",
        "remark",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (tourAccount) => {
      touraccount
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: tourAccount,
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
  touraccount
    .findAll({
      attributes: [
        "id",
        "date",
        "transaction_type",
        "tour_date_id",
        "amount",
        "remark",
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

// Get Single touraccount Detail
exports.findDetail = (req, res) => {
  touraccount
    .findByPk(req.params.id)
    .then(async (touraccountResult) => {
      if (touraccountResult) {
        res.send(touraccountResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Account not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create touraccount
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    tour_date_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  touraccount
    .findOne({
      where: {
        transaction_type: data.transaction_type,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Transaction type already in use!" },
        });
      } else {
        touraccount
          .create({
            date: data.date,
            transaction_type: data.transaction_type,
            tour_date_id: data.tour_date_id,
            amount: data.amount,
            remark: data.remark,
          })
          .then(function (addedtouraccount) {
            if (addedtouraccount) {
              res.send({
                message: "Tour Account has been added successfully.",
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

// Get Single touraccount
exports.findOne = (req, res) => {
  touraccount
    .findByPk(req.params.id)
    .then((touraccountResult) => {
      if (touraccountResult) {
        res.send(touraccountResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Account not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update touraccount
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    tour_date_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  touraccount
    .findByPk(req.params.id)
    .then((existtouraccount) => {
      if (!existtouraccount) {
        res.status(300).send({
          error: { message: "Tour Account not Found" },
        });
      } else {
        existtouraccount
          .update({
            date: data.date,
            transaction_type: data.transaction_type,
            tour_date_id: data.tour_date_id,
            amount: data.amount,
            remark: data.remark,
          })
          .then(function (updatedtouraccount) {
            if (updatedtouraccount) {
              if (updatedtouraccount) {
                res.send({
                  message: "Tour Account has been updated successfully.",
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

// Delete touraccount
exports.delete = (req, res) => {
  touraccount
    .findByPk(req.params.id)
    .then((touraccount) => {
      if (!touraccount) {
        res.status(300).send({
          error: { message: "Tour Account not Found" },
        });
      } else {
        touraccount
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtouraccount) {
            if (updatedtouraccount) {
              res.send({
                message: "Tour Account has been deleted successfully.",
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

//get tour
exports.findtour = (req, res) => {
  touraccount
    .findAll({
      where: { tour_date_id: req.params.tour_date_id },
    })
    .then((tourResult) => {
      if (tourResult) {
        res.send(tourResult);
      } else {
        res.status(404).send({
          error: { message: "Tour not found." },
        });
      }
    })
    .catch((err) => {
      console.error("Error:", err);
      res.status(500).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// // create update merge API condition ----------

exports.createUpdate = async (req, res) => {
  const data = req.body;

  try {
    const existingTourAccount = await touraccount.findByPk(data.id);

    if (existingTourAccount) {
      // If the record with the given ID exists, update it
      await existingTourAccount.update({
        date: data.date,
        transaction_type: data.transaction_type,
        tour_date_id: data.tour_date_id,
        amount: data.amount,
        remark: data.remark,
      });

      return res.json({
        message: "Tour Account has been updated successfully.",
      });
    } else {
      // If the record with the given ID does not exist, create a new one
      await touraccount.create({
        date: data.date,
        transaction_type: data.transaction_type,
        tour_date_id: data.tour_date_id,
        amount: data.amount,
        remark: data.remark,
      });

      return res.json({
        message: "Tour Account has been added successfully.",
      });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: { message: "Something went wrong. Please try again." },
    });
  }
};
