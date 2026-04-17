const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const vehicle = db.vehicle;
const { Validator } = require("node-input-validator");

// Get All pricingtype
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        vehicle_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }
  var orderColumn = "vehicle_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "vehicle_name";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  vehicle
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["vehicle_id", "vehicle_name"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (vehicles) => {
      vehicle
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: vehicles,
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
  vehicle
    .findAll({
      attributes: ["vehicle_id", "vehicle_name"],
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
  vehicle
    .findByPk(req.params.vehicle_id)
    .then(async (vehicleResult) => {
      if (vehicleResult) {
        res.send(vehicleResult);
      } else {
        res.status(300).send({
          error: { message: "Vehicle not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create vehicle
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    vehicle_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  vehicle
    .findOne({
      where: {
        vehicle_name: data.vehicle_name,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Vehicle already in use!" },
        });
      } else {
        vehicle
          .create({
            vehicle_name: data.vehicle_name,
          })
          .then(function (addedVehicle) {
            if (addedVehicle) {
              res.send({
                message: "Vehicle has been added successfully.",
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

// Get Single vehicle
exports.findOne = (req, res) => {
  vehicle
    .findByPk(req.params.vehicle_id)
    .then((vehicleResult) => {
      if (vehicleResult) {
        res.send(vehicleResult);
      } else {
        res.status(300).send({
          error: { message: "Vehicle not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update Vehicle
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    vehicle_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  vehicle
    .findByPk(req.params.vehicle_id)
    .then((existVehicle) => {
      if (!existVehicle) {
        res.status(300).send({
          error: { message: "Vehicle not Found" },
        });
      } else {
        existVehicle
          .update({
            vehicle_name: data.vehicle_name,
          })
          .then(function (updatedVehicle) {
            if (updatedVehicle) {
              if (updatedVehicle) {
                res.send({
                  message: "Vehicle has been updated successfully.",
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

// Delete vehicle
exports.delete = (req, res) => {
  vehicle
    .findByPk(req.params.vehicle_id)
    .then((vehicle) => {
      if (!vehicle) {
        res.status(300).send({
          error: { message: "Vehicle not Found" },
        });
      } else {
        vehicle
          .update({
            is_deleted: 1,
          })
          .then(function (updatedVehicle) {
            if (updatedVehicle) {
              res.send({
                message: "Vehicle has been deleted successfully.",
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
