const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const cook = db.cook;
const { Validator } = require("node-input-validator");

// Get All cook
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

  cook
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "name", "contact_number", "is_active"],
      order: [[orderColumn, order]],
      offset: req.body.start,

      subQuery: false,
    })
    .then(async (Cook) => {
      cook
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: Cook,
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

// Get All cook
exports.findAllActiveCook = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];

  cook
    .findAll({
      where: {
        is_deleted: 0,
        is_active: 1,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "name", "contact_number", "is_active"],
      offset: req.body.start,

      subQuery: false,
    })
    .then(async (Cook) => {
      cook
        .count({
          where: {
            is_deleted: 0,
            is_active: 1,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: Cook,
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
  cook
    .findAll({
      attributes: ["id", "name", "contact_number", "is_active"],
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

// Get Single cook Detail
exports.findDetail = (req, res) => {
  cook
    .findByPk(req.params.id)
    .then(async (cookResult) => {
      if (cookResult) {
        res.send(cookResult);
      } else {
        res.status(300).send({
          error: { message: "Cook not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create cook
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

  cook
    .create({
      name: data.name,
      contact_number: data.contact_number,
      is_active: data.is_active,
    })
    .then(function (addedcook) {
      if (addedcook) {
        res.send({
          message: "Cook has been added successfully.",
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

// Get Single cook
exports.findOne = (req, res) => {
  cook
    .findByPk(req.params.id)
    .then((cookResult) => {
      if (cookResult) {
        res.send(cookResult);
      } else {
        res.status(300).send({
          error: { message: "Cook not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update cook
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
  cook
    .findByPk(req.params.id)
    .then((existcook) => {
      if (!existcook) {
        res.status(300).send({
          error: { message: "Cook not Found" },
        });
      } else {
        existcook
          .update({
            name: data.name,
            contact_number: data.contact_number,
            is_active: data.is_active,
          })
          .then(function (updatedcook) {
            if (updatedcook) {
              if (updatedcook) {
                res.send({
                  message: "Cook has been updated successfully.",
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

// Delete cook
exports.delete = (req, res) => {
  cook
    .findByPk(req.params.id)
    .then((cook) => {
      if (!cook) {
        res.status(300).send({
          error: { message: "Cook not Found" },
        });
      } else {
        cook
          .update({
            is_deleted: 1,
          })
          .then(function (updatedcook) {
            if (updatedcook) {
              res.send({
                message: "Cook has been deleted successfully.",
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

  const v = new Validator(data, {
    status: "required|boolean",
    id: "required|integer",
  });
  const matched = await v.check();

  if (!matched) {
    return res.status(400).send(v.errors);
  }

  try {
    cook.findByPk(data.id);

    if (!cook) {
      return res.status(404).send({
        error: { message: "Cook not found" },
      });
    }

    const [rowsUpdated] = await cook.update(
      { is_active: data.status },
      { where: { id: data.id } }
    );

    if (rowsUpdated) {
      const message =
        data.status === true
          ? "Cook has been activated successfully."
          : "Cook has been deactivated successfully.";

      return res.send({ message });
    } else {
      return res.status(500).send({
        error: { message: "Something went wrong. Please try again." },
      });
    }
  } catch (err) {
    return res.status(500).send({
      error: { message: err.message || "Something went wrong" },
    });
  }
};
