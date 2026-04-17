const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const bordingMaster = db.bordingMaster;
const { Validator } = require("node-input-validator");

// Get All bordingMaster
exports.findAllactiveData = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        bording_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        state_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        city_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "bording_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "bording_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "state_id";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "city_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  bordingMaster
    .findAll({
      where: {
        is_deleted: 0,
        is_active: 1,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "bording_name", "state_id", "city_id"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (bordingmaster) => {
      bordingMaster
        .count({
          where: {
            is_deleted: 0,
            is_active: 1,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: bordingmaster,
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

// Get All bordingMaster
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        bording_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        state_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        city_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "bording_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "bording_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "state_id";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "city_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  bordingMaster
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "bording_name", "state_id", "city_id"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (bordingmaster) => {
      bordingMaster
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: bordingmaster,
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
  bordingMaster
    .findAll({
      attributes: ["id", "bording_name", "state_id", "city_id"],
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

// Get Single bordingMaster Detail
exports.findDetail = (req, res) => {
  bordingMaster
    .findByPk(req.params.id)
    .then(async (bordingMasterResult) => {
      if (bordingMasterResult) {
        res.send(bordingMasterResult);
      } else {
        res.status(300).send({
          error: { message: "Boarding not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create bordingMaster
exports.create = async (req, res) => {
  const data = req.body;

  const v = new Validator(data, {
    bording_name: "required",
    // state_id: "required",
    // city_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  bordingMaster
    .findOne({
      where: {
        bording_name: data.bording_name,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Boarding already in use!" },
        });
      } else {
        bordingMaster
          .create({
            bording_name: data.bording_name,
            state_id: data.state_id,
            city_id: data.city_id,
            is_active: data.is_active,
          })
          .then(function (addedbordingMaster) {
            if (addedbordingMaster) {
              res.send({
                message: "Boarding has been added successfully.",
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

// Get Single bordingMaster
exports.findOne = (req, res) => {
  bordingMaster
    .findByPk(req.params.id)
    .then((bordingMasterResult) => {
      if (bordingMasterResult) {
        res.send(bordingMasterResult);
      } else {
        res.status(300).send({
          error: { message: "Boarding not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update bordingMaster
exports.update = async (req, res) => {
  const data = req.body;

  const v = new Validator(data, {
    bording_name: "required",
  });
  const matched = await v.check();

  if (!matched) {
    return res.status(300).send(v.errors);
  }
  bordingMaster
    .findByPk(req.params.id)
    .then((existbordingMaster) => {
      if (!existbordingMaster) {
        res.status(300).send({
          error: { message: "Boarding not Found" },
        });
      } else {
        existbordingMaster
          .update({
            bording_name: data.bording_name,
            state_id: data.state_id,
            city_id: data.city_id,
            is_active: data.is_active,
          })
          .then(function (updatedbordingMaster) {
            if (updatedbordingMaster) {
              if (updatedbordingMaster) {
                res.send({
                  message: "Boarding has been updated successfully.",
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

// Delete bordingMaster
exports.delete = (req, res) => {
  bordingMaster
    .findByPk(req.params.id)
    .then((bordingMaster) => {
      if (!bordingMaster) {
        res.status(300).send({
          error: { message: "Boarding not Found" },
        });
      } else {
        bordingMaster
          .update({
            is_deleted: 1,
          })
          .then(function (updatedbordingMaster) {
            if (updatedbordingMaster) {
              res.send({
                message: "Boarding has been deleted successfully.",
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
