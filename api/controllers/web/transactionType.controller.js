const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const transactionType = db.transactionType;
const { Validator } = require("node-input-validator");

// Get All transactionType
exports.findAllActiveData = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        cr_dr: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        transaction_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "transaction_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "cr_dr";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "transaction_name";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  transactionType
    .findAll({
      where: {
        is_deleted: 0,
        is_active: 1,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "cr_dr", "transaction_name"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (transactiontype) => {
      transactionType
        .count({
          where: {
            is_deleted: 0,
            is_active: 1,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: transactiontype,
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

// Get All transactionType
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        cr_dr: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        transaction_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "transaction_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "cr_dr";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "transaction_name";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  transactionType
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "cr_dr", "transaction_name"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (transactiontype) => {
      transactionType
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: transactiontype,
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
  transactionType
    .findAll({
      attributes: ["id", "cr_dr", "transaction_name"],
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

// Get Single transactionType Detail
exports.findDetail = (req, res) => {
  transactionType
    .findByPk(req.params.id)
    .then(async (transactionTypeResult) => {
      if (transactionTypeResult) {
        res.send(transactionTypeResult);
      } else {
        res.status(300).send({
          error: { message: "Transaction Type not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create transactionType
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    cr_dr: "required",
    transaction_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  transactionType
    .create({
      cr_dr: data.cr_dr,
      transaction_name: data.transaction_name,
      is_active: data.is_active,
    })
    .then(function (addedtransactionType) {
      if (addedtransactionType) {
        res.send({
          message: "Transaction Type has been added successfully.",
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
};

// Get Single transactionType
exports.findOne = (req, res) => {
  transactionType
    .findByPk(req.params.id)
    .then((transactionTypeResult) => {
      if (transactionTypeResult) {
        res.send(transactionTypeResult);
      } else {
        res.status(300).send({
          error: { message: "Transaction Type not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update transactionType
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    cr_dr: "required",
    transaction_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  transactionType
    .findByPk(req.params.id)
    .then((existtransactionType) => {
      if (!existtransactionType) {
        res.status(300).send({
          error: { message: "Transaction Type not Found" },
        });
      } else {
        existtransactionType
          .update({
            cr_dr: data.cr_dr,
            transaction_name: data.transaction_name,
            is_active: data.is_active,
          })
          .then(function (updatedtransactionType) {
            if (updatedtransactionType) {
              if (updatedtransactionType) {
                res.send({
                  message: "Transaction Type has been updated successfully.",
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

// Delete transactionType
exports.delete = (req, res) => {
  transactionType
    .findByPk(req.params.id)
    .then((transactionType) => {
      if (!transactionType) {
        res.status(300).send({
          error: { message: "Transaction Type not Found" },
        });
      } else {
        transactionType
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtransactionType) {
            if (updatedtransactionType) {
              res.send({
                message: "Transaction Type has been deleted successfully.",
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
