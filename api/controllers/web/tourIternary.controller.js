const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const tour_iternary = db.tour_iternary;
const { Validator } = require("node-input-validator");

// Get All tour_iternary
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        day_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_place: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        iternary: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        night_hold: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        index_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "day_no";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "day_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "tour_place";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "iternary";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "night_hold";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "index_no";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "tour_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }
  tour_iternary
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "day_no",
        "tour_place",
        "iternary",
        "night_hold",
        "index_no",
        "tour_id",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      // limit: req.body.length,
      subQuery: false,
    })
    .then(async (touriternary) => {
      tour_iternary
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: touriternary,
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
  tour_iternary
    .findAll({
      attributes: [
        "id",
        "day_no",
        "tour_place",
        "iternary",
        "night_hold",
        "index_no",
        "tour_id",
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

// Get Single tour_iternary Detail
exports.findDetail = (req, res) => {
  tour_iternary
    .findByPk(req.params.id)
    .then(async (tour_iternaryResult) => {
      if (tour_iternaryResult) {
        res.send(tour_iternaryResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Iternary not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get Single tour_iternary
exports.findOne = (req, res) => {
  tour_iternary
    .findByPk(req.params.id)
    .then((tour_iternaryResult) => {
      if (tour_iternaryResult) {
        res.send(tour_iternaryResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Iternary  not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update tour_iternary
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    tour_id: "required",
    day_no: "required",
    tour_place: "required",
    iternary: "required",
    night_hold: "required",
    index_no: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  tour_iternary
    .findByPk(req.params.id)
    .then((existtour_iternary) => {
      if (!existtour_iternary) {
        res.status(300).send({
          error: { message: "Tour Iternary  not Found" },
        });
      } else {
        existtour_iternary
          .update({
            day_no: data.day_no,
            tour_id: data.tour_id,
            tour_place: data.tour_place,
            iternary: data.iternary,
            night_hold: data.night_hold,
            index_no: data.index_no,
          })
          .then(function (updatedtour_iternary) {
            if (updatedtour_iternary) {
              if (updatedtour_iternary) {
                res.send({
                  message: "Tour Iternary  has been updated successfully.",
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

//--------------------- Delete tour_iternary-----------------
exports.delete = (req, res) => {
  tour_iternary
    .findByPk(req.params.id)
    .then((tour_iternary) => {
      if (!tour_iternary) {
        res.status(300).send({
          error: { message: "Tour Iternary  not Found" },
        });
      } else {
        tour_iternary
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtour_iternary) {
            if (updatedtour_iternary) {
              res.send({
                message: "Tour Iternary  has been deleted successfully.",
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
// Create tour_iternary
exports.create = async (req, res) => {
  const dataArray = req.body.touriternary; // Assuming you receive an array of data
  // You can use Promise.all to handle multiple async operations
  Promise.all(
    dataArray.map(async (data) => {
      const v = new Validator(data, {
        tour_id: "required",
        day_no: "required",
        tour_place: "required",
        iternary: "required",
        night_hold: "required",
        index_no: "required",
      });
      const matched = await v.check();
      if (!matched) {
        return Promise.reject({ error: { message: v.errors } });
      }

      // Create a new tour_iternary record
      return tour_iternary.create({
        day_no: data.day_no,
        tour_id: data.tour_id,
        tour_place: data.tour_place,
        iternary: data.iternary,
        night_hold: data.night_hold,
        index_no: data.index_no,
      });
    })
  )
    .then((addedtour_iternary) => {
      res.send({
        message: "Tour Iternary records have been added successfully.",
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
exports.findtourItinerary = (req, res) => {
  tour_iternary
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
// Update tour_iternary no--------------------------------------
// Update multiple tour_iternary records
exports.updateMultiple = async (req, res) => {
  const dataArray = req.body.touriternary;
  const tour_id = req.params.tour_id;
  try {
    const existingTourIternary = await tour_iternary.findAll({
      where: {
        tour_id: tour_id,
      },
    });
    const existingIds = existingTourIternary.map((route) => route.id);
    const idsToRemove = existingIds.filter(
      (id) => !dataArray.some((data) => data.id === id)
    );
    const idsToUpdate = dataArray.filter((data) =>
      existingIds.includes(data.id)
    );
    if (idsToRemove.length > 0) {
      await tour_iternary.destroy({
        where: {
          id: idsToRemove,
          tour_id: tour_id,
        },
      });
    }
    for (const data of idsToUpdate) {
      await tour_iternary.update(
        {
          day_no: data.day_no,
          tour_id: data.tour_id,
          tour_place: data.tour_place,
          iternary: data.iternary,
          night_hold: data.night_hold,
          index_no: data.index_no,
        },
        {
          where: {
            id: data.id,
            tour_id: tour_id,
          },
        }
      );
    }

    const idsToAdd = dataArray.filter((data) => !existingIds.includes(data.id));
    for (const data of idsToAdd) {
      await tour_iternary.create({
        day_no: data.day_no,
        tour_id: data.tour_id,
        tour_place: data.tour_place,
        iternary: data.iternary,
        night_hold: data.night_hold,
        index_no: data.index_no,
      });
    }
    res.send({
      message: "Tour Iternary records have been updated successfully.",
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
