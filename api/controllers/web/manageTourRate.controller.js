const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const tourrate = db.tourrate;
const { Validator } = require("node-input-validator");

// Get All tourrate
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        tour_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        fromdate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        todate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        ac_nonac: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        pricing_type_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        price: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "tour_id";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "tour_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "ac_nonac";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "pricing_type_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "price";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "fromdate";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "todate";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  tourrate
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "tour_id",
        "fromdate",
        "todate",
        "type",
        "pricing_type_id",
        "price",
        "ac_nonac",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (tourRate) => {
      tourrate
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: tourRate,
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
  tourrate
    .findAll({
      attributes: [
        "id",
        "tour_id",
        "fromdate",
        "todate",
        "type",
        "pricing_type_id",
        "price",
        "ac_nonac",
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

//--------------- Get Single tourrate Detail------------
exports.findDetail = (req, res) => {
  tourrate
    .findByPk(req.params.id)
    .then(async (tourrateResult) => {
      if (tourrateResult) {
        res.send(tourrateResult);
      } else {
        res.status(300).send({
          error: { message: "tourrate not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get Single tourrate
exports.findOne = (req, res) => {
  tourrate
    .findByPk(req.params.id)
    .then((tourrateResult) => {
      if (tourrateResult) {
        res.send(tourrateResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Rate  not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update tourrate
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    tour_id: "required",
    fromdate: "required",
    todate: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  tourrate
    .findByPk(req.params.id)
    .then((existtourrate) => {
      if (!existtourrate) {
        res.status(300).send({
          error: { message: "Tour Rate  not Found" },
        });
      } else {
        existtourrate
          .update({
            tour_id: data.tour_id,
            fromdate: data.fromdate,
            todate: data.todate,
          })
          .then(function (updatedtourrate) {
            if (updatedtourrate) {
              if (updatedtourrate) {
                res.send({
                  message: "Tour Rate  has been updated successfully.",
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

// Delete tourrate
exports.delete = (req, res) => {
  tourrate
    .findByPk(req.params.id)
    .then((tourrate) => {
      if (!tourrate) {
        res.status(300).send({
          error: { message: "Tour Rate  not Found" },
        });
      } else {
        tourrate
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtourrate) {
            if (updatedtourrate) {
              res.send({
                message: "Tour Rate  has been deleted successfully.",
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

// ---------------Array type data entry---------------
// Create tourrate
exports.create = async (req, res) => {
  const dataArray = req.body.tourrate;
  Promise.all(
    dataArray.map(async (data) => {
      const v = new Validator(data, {
        tour_id: "required",
        type: "required",
        fromdate: "required",
        todate: "required",
        ac_nonac: "required",
      });
      const matched = await v.check();
      if (!matched) {
        return Promise.reject({ error: { message: v.errors } });
      }

      // Create a new tourrate record
      return tourrate.create({
        tour_id: data.tour_id,
        type: data.type,
        fromdate: data.fromdate,
        todate: data.todate,
        ac_nonac: data.ac_nonac,
      });
    })
  )
    .then((addedtourrate) => {
      res.send({
        message: "Tour Rate records have been added successfully.",
      });
    })
    .catch((err) => {
      if (err.error) {
        res.status(300).send(err);
      } else {
        res.status(300).send({
          error: { message: err.message || "Something went wrong" },
        });
      }
    });
};
// ---------------get tour  data-------------
exports.findtourRates = (req, res) => {
  tourrate
    .findAll({
      where: { tour_id: req.params.tour_id },
    })
    .then((Result) => {
      if (Result) {
        res.send(Result);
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
// Update tourrate no--------------------------------------
// Update multiple tourrate records
exports.updateMultiple = async (req, res) => {
  const dataArray = req.body.tourrate;
  const tour_id = req.params.tour_id;
  try {
    // Find all existing tourrate records for the given tour_no
    const existingTourRate = await tourrate.findAll({
      where: {
        tour_id: tour_id,
      },
    });
    const existingIds = existingTourRate.map((route) => route.id);
    // Identify IDs to remove and IDs to update
    const idsToRemove = existingIds.filter(
      (id) => !dataArray.some((data) => data.id === id)
    );
    const idsToUpdate = dataArray.filter((data) =>
      existingIds.includes(data.id)
    );
    // Remove tourrate records with IDs that need to be removed
    if (idsToRemove.length > 0) {
      await tourrate.destroy({
        where: {
          id: idsToRemove,
          tour_id: tour_id,
        },
      });
    }
    // Update existing tourrate records
    for (const data of idsToUpdate) {
      await tourrate.update(
        {
          tour_id: data.tour_id,
          fromdate: data.fromdate,
          todate: data.todate,
          type: data.type,
          pricing_type_id: data.pricing_type_id,
          price: data.price,
          ac_nonac: data.ac_nonac,
        },
        {
          where: {
            id: data.id,
            tour_id: tour_id,
          },
        }
      );
    }
    // Create new tourrate records for IDs that need to be added
    const idsToAdd = dataArray.filter((data) => !existingIds.includes(data.id));
    for (const data of idsToAdd) {
      await tourrate.create({
        tour_id: data.tour_id,
        fromdate: data.fromdate,
        todate: data.todate,
        type: data.type,
        pricing_type_id: data.pricing_type_id,
        price: data.price,
        ac_nonac: data.ac_nonac,
      });
    }
    res.send({
      message: "Tour Rate records have been updated successfully.",
    });
  } catch (err) {
    if (err.error) {
      res.status(400).send(err);
    } else {
      res.status(400).send({
        error: { message: err.message || "Something went wrong" },
      });
    }
  }
};
