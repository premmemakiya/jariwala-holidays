const db = require("../../models");
const cities = db.cities;
const Op = db.Op;
const state = db.state;
const { Sequelize } = require("sequelize");
const { Validator } = require("node-input-validator");

// Get All City
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        city: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        state_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "city";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "city";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "state_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  cities
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "city", "state_id"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (City) => {
      cities
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: City,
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
  cities
    .findAll({
      attributes: ["id", "city", "state_id"],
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

// Get Single City Detail
exports.findDetail = (req, res) => {
  cities
    .findByPk(req.params.id)
    .then(async (CityResult) => {
      if (CityResult) {
        res.send(CityResult);
      } else {
        res.status(300).send({
          error: { message: "City not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create City
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    city: "required",
    state_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  cities
    .findOne({
      where: {
        city: data.city,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "city already in use!" },
        });
      } else {
        cities
          .create({
            city: data.city,
            state_id: data.state_id,
          })
          .then(function (addedCity) {
            if (addedCity) {
              res.send({
                message: "City has been added successfully.",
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

// Get Single City
exports.findOne = (req, res) => {
  cities
    .findByPk(req.params.id)
    .then((CityResult) => {
      if (CityResult) {
        res.send(CityResult);
      } else {
        res.status(300).send({
          error: { message: "City not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update City
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    city: "required",
    state_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  cities
    .findByPk(req.params.id)
    .then((existCity) => {
      if (!existCity) {
        res.status(300).send({
          error: { message: "City not Found" },
        });
      } else {
        existCity
          .update({
            city: data.city,
            state_id: data.state_id,
          })
          .then(function (updatedCity) {
            if (updatedCity) {
              if (updatedCity) {
                res.send({
                  message: "City has been updated successfully.",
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

// Delete City
exports.delete = (req, res) => {
  cities
    .findByPk(req.params.id)
    .then((City) => {
      if (!City) {
        res.status(300).send({
          error: { message: "City not Found" },
        });
      } else {
        City.update({
          is_deleted: 1,
        })
          .then(function (updatedCity) {
            if (updatedCity) {
              res.send({
                message: "City has been deleted successfully.",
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

// ---------------get state id data-------------
exports.findOneNo = (req, res) => {
  cities
    .findAll({
      where: { state_id: req.params.state_id },
    })
    .then((stateidResult) => {
      if (stateidResult) {
        res.send(stateidResult);
      } else {
        res.status(404).send({
          error: { message: "state id not found." },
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

// Get All City
exports.findAllData = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        city: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        state_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "city";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "city";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "state_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  cities
    .findAll({
      where: { is_deleted: 0, [Op.or]: whereOrStatement },
      include: [
        {
          model: state,
          as: "state",
          on: {
            state_id: Sequelize.where(
              Sequelize.col("state.state_id"),
              "=",
              Sequelize.col("cities.state_id")
            ),
          },
        },
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (City) => {
      cities
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: City,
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
