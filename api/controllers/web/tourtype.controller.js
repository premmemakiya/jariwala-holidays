const db = require("../../models");
const TourType = db.TourType;
const Op = db.Op;
const { Validator } = require("node-input-validator");

// Get All TourType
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
  TourType.findAll({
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
    .then(async (tourtype) => {
      TourType.count({
        where: {
          is_deleted: 0,
          [Op.or]: whereOrStatement,
        },
      })
        .then(async (counts) => {
          res.send({
            data: tourtype,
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
  TourType.findAll({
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

// Get Single TourType Detail
exports.findDetail = (req, res) => {
  TourType.findByPk(req.params.id)
    .then(async (TourTypeResult) => {
      if (TourTypeResult) {
        res.send(TourTypeResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Type not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create TourType
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  TourType.findOne({
    where: { name: data.name, is_deleted: 0 },
  })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Name already in use!" },
        });
      } else {
        TourType.create({
          name: data.name,
        })
          .then(function (addedTourType) {
            if (addedTourType) {
              res.send({
                message: "Tour Type has been added successfully.",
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

// Get Single TourType
exports.findOne = (req, res) => {
  TourType.findByPk(req.params.id)
    .then((TourTypeResult) => {
      if (TourTypeResult) {
        res.send(TourTypeResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Type not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update TourType
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  TourType.findByPk(req.params.id)
    .then((existTourType) => {
      if (!existTourType) {
        res.status(300).send({
          error: { message: "Tour Type not Found" },
        });
      } else {
        existTourType
          .update({
            name: data.name,
          })
          .then(function (updatedTourType) {
            if (updatedTourType) {
              if (updatedTourType) {
                res.send({
                  message: "Tour Type has been updated successfully.",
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

// Delete TourType
exports.delete = (req, res) => {
  TourType.findByPk(req.params.id)
    .then((TourType) => {
      if (!TourType) {
        res.status(300).send({
          error: { message: "Tour Type not Found" },
        });
      } else {
        TourType.update({
          is_deleted: 1,
        })
          .then(function (updatedTourType) {
            if (updatedTourType) {
              res.send({ message: "Tour Type has been deleted successfully." });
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
