const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const destination_type = db.destination_type;
const { Validator } = require("node-input-validator");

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

  destination_type
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "name"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (destinationtype) => {
      destination_type
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: destinationtype,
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
  destination_type
    .findAll({
      attributes: ["id", "name"],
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
  destination_type
    .findByPk(req.params.id)
    .then(async (Result) => {
      if (Result) {
        res.send(Result);
      } else {
        res.status(300).send({
          error: { message: "Destination Type not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  destination_type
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
        destination_type
          .create({
            name: data.name,
          })
          .then(function (added) {
            if (added) {
              res.send({
                message: "Destination Type has been added successfully.",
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

exports.findOne = (req, res) => {
  destination_type
    .findByPk(req.params.id)
    .then((Result) => {
      if (Result) {
        res.send(Result);
      } else {
        res.status(300).send({
          error: { message: "Destination Type not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  destination_type
    .findByPk(req.params.id)
    .then((exist) => {
      if (!exist) {
        res.status(300).send({
          error: { message: "Destination Type not Found" },
        });
      } else {
        exist
          .update({
            name: data.name,
          })
          .then(function (updated) {
            if (updated) {
              if (updated) {
                res.send({
                  message: "Destination Type has been updated successfully.",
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

exports.delete = (req, res) => {
  destination_type
    .findByPk(req.params.id)
    .then((destination_type) => {
      if (!destination_type) {
        res.status(300).send({
          error: { message: "Destination Type not Found" },
        });
      } else {
        destination_type
          .update({
            is_deleted: 1,
          })
          .then(function (destination_type) {
            if (destination_type) {
              res.send({
                message: "Destination Type has been deleted successfully.",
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
