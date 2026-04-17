const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const tour_manager = db.tour_manager;
const { Validator } = require("node-input-validator");

// Get All tour_manager
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_number: {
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
    } else {
      orderColumn = "contact_number";
      order = req.body.order[0].dir.toUpperCase();
    }
  }
  tour_manager
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "name", "contact_number", "is_active"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (tourmanager) => {
      tour_manager
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: tourmanager,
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
  tour_manager
    .findAll({
      attributes: ["id", "name", "contact_number"],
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

// Get Single tour_manager Detail
exports.findDetail = (req, res) => {
  tour_manager
    .findByPk(req.params.id)
    .then(async (tour_managerResult) => {
      if (tour_managerResult) {
        res.send(tour_managerResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Manager not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create tour_manager
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    name: "required",
    contact_number: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  tour_manager
    .create({
      name: data.name,
      contact_number: data.contact_number,
      is_active: data.is_active,
    })
    .then(function (addedtour_manager) {
      if (addedtour_manager) {
        res.send({
          message: "Tour Manager has been added successfully.",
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

// Get Single tour_manager
exports.findOne = (req, res) => {
  tour_manager
    .findByPk(req.params.id)
    .then((tour_managerResult) => {
      if (tour_managerResult) {
        res.send(tour_managerResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Manager not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update tour_manager
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    name: "required",
    contact_number: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  tour_manager
    .findByPk(req.params.id)
    .then((existtour_manager) => {
      if (!existtour_manager) {
        res.status(300).send({
          error: { message: "Tour Manager not Found" },
        });
      } else {
        existtour_manager
          .update({
            name: data.name,
            contact_number: data.contact_number,
            is_active: data.is_active,
          })
          .then(function (updatedtour_manager) {
            if (updatedtour_manager) {
              if (updatedtour_manager) {
                res.send({
                  message: "Tour Manager has been updated successfully.",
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

// Delete tour_manager
exports.delete = (req, res) => {
  tour_manager
    .findByPk(req.params.id)
    .then((tour_manager) => {
      if (!tour_manager) {
        res.status(300).send({
          error: { message: "Tour Manager not Found" },
        });
      } else {
        tour_manager
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtour_manager) {
            if (updatedtour_manager) {
              res.send({
                message: "Tour Manager has been deleted successfully.",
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

exports.changeActiveUnactive = async (req, res) => {
  const data = req.body;

  // Input validation
  const v = new Validator(req.body, {
    status: "required|boolean",
    id: "required",
  });
  const matched = await v.check();

  if (!matched) {
    return res.status(400).send(v.errors);
  }

  // Find the tour manager by ID
  tour_manager
    .findByPk(data.id)
    .then((tour_manager) => {
      if (!tour_manager) {
        return res.status(404).send({
          error: { message: "Tour Manager not found" },
        });
      }

      // Update the status
      tour_manager
        .update({
          is_active: data.status,
        })
        .then((updatedTourManager) => {
          if (updatedTourManager) {
            // Set response message based on status
            const message =
              data.status === true
                ? "Tour Manager has been activated successfully."
                : "Tour Manager has been deactivated successfully.";

            res.send({ message });
          } else {
            res.status(500).send({
              error: { message: "Something went wrong. Please try again." },
            });
          }
        })
        .catch((err) => {
          res.status(500).send({
            error: { message: err.message || "Something went wrong" },
          });
        });
    })
    .catch((err) => {
      res.status(500).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get All tour_manager
exports.findAllActivemanager = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];

  tour_manager
    .findAll({
      where: {
        is_deleted: 0,
        is_active: 1,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "name", "contact_number", "is_active"],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (tourmanager) => {
      tour_manager
        .count({
          where: {
            is_deleted: 0,
            is_active: 1,

            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: tourmanager,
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
