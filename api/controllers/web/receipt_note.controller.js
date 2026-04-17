const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const receipt_note = db.receipt_note;
const { Validator } = require("node-input-validator");

// Get All Data
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        receipt_detail: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }
  var orderColumn = "id";
  var order = "DESC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "id";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  receipt_note
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "receipt_detail"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (receipt_Management) => {
      receipt_note
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: receipt_Management,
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
  receipt_note
    .findAll({
      where: { is_deleted: 0 },
      attributes: ["id", "receipt_detail"],
    })
    .then(async (results) => {
      res.send(results);
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    receipt_detail: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }

  receipt_note
    .create({
      receipt_detail: data.receipt_detail,
    })
    .then(function (added) {
      if (added) {
        res.send({
          message: "Receipt Note has been added successfully",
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
};

// Get Single Detail
exports.findOne = (req, res) => {
  receipt_note
    .findByPk(req.params.id)
    .then((result) => {
      if (result) {
        res.send(result);
      } else {
        res.status(300).send({
          error: { message: "Data not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

exports.findDetail = (req, res) => {
  receipt_note
    .findByPk(req.params.id)
    .then((result) => {
      if (result) {
        res.send(result);
      } else {
        res.status(300).send({
          error: { message: "Data not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    receipt_detail: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }

  receipt_note
    .findByPk(req.params.id)
    .then((exist) => {
      if (!exist) {
        res.status(300).send({
          error: { message: "Data not Found" },
        });
      } else {
        exist
          .update({
            receipt_detail: data.receipt_detail,
          })
          .then(function (updated) {
            if (updated) {
              res.send({
                message: "Receipt Note has been updated successfully.",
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
    });
};

// Delete Detail
exports.delete = (req, res) => {
  receipt_note
    .findByPk(req.params.id)
    .then((result) => {
      if (!result) {
        res.status(300).send({
          error: { message: "Data not Found" },
        });
      } else {
        result
          .update({
            is_deleted: 1,
          })
          .then(function (updated) {
            if (updated) {
              res.send({
                message: "Receipt Note has been deleted successfully.",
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
