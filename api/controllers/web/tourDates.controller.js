const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const tourdates = db.tourdates;
const { Validator } = require("node-input-validator");

// Get All tourdates
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        tour_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        dates: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "dates";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "tour_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "dates";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "tour_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  tourdates
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "tour_type", "dates", "tour_id"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      // limit: req.body.length,
      subQuery: false,
    })
    .then(async (tour_dates) => {
      tourdates
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: tour_dates,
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
  tourdates
    .findAll({
      attributes: ["id", "tour_type", "dates", "tour_id"],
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

// Get Single tourdates Detail
exports.findDetail = (req, res) => {
  tourdates
    .findByPk(req.params.id)
    .then(async (tourdatesResult) => {
      if (tourdatesResult) {
        res.send(tourdatesResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Dates not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get Single tourdates
exports.findOne = (req, res) => {
  tourdates
    .findByPk(req.params.id)
    .then((tourdatesResult) => {
      if (tourdatesResult) {
        res.send(tourdatesResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Dates not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update tourdates
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    tour_id: "required",
    tour_type: "required",
    dates: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  tourdates
    .findByPk(req.params.id)
    .then((existtourdates) => {
      if (!existtourdates) {
        res.status(300).send({
          error: { message: "Tour Dates not Found" },
        });
      } else {
        existtourdates
          .update({
            tour_type: data.tour_type,
            tour_id: data.tour_id,
            dates: data.dates,
          })
          .then(function (updatedtourdates) {
            if (updatedtourdates) {
              if (updatedtourdates) {
                res.send({
                  message: "Tour Dates has been updated successfully.",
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

// Delete tourdates
exports.delete = (req, res) => {
  tourdates
    .findByPk(req.params.id)
    .then((tourdates) => {
      if (!tourdates) {
        res.status(300).send({
          error: { message: "Tour Dates not Found" },
        });
      } else {
        tourdates
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtourdates) {
            if (updatedtourdates) {
              res.send({
                message: "Tour Dates  has been deleted successfully.",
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
// Create tourdates
exports.create = async (req, res) => {
  const dataArray = req.body.tourdates; // Assuming you receive an array of data
  // You can use Promise.all to handle multiple async operations
  Promise.all(
    dataArray.map(async (data) => {
      const v = new Validator(data, {
        tour_id: "required",
        tour_type: "required",
        dates: "required",
      });
      const matched = await v.check();
      if (!matched) {
        return Promise.reject({ error: { message: v.errors } });
      }

      // Create a new tourdates record
      return tourdates.create({
        tour_id: data.tour_id,
        tour_type: data.tour_type,
        dates: data.dates,
      });
    }),
  )
    .then((addedtourdates) => {
      res.send({
        message: "Tour Date records have been added successfully.",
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
exports.findtourDates = async (req, res) => {
  try {
    const data = await tourdates.findAll({
      where: { tour_id: req.params.tour_id },
      include: [
        {
          model: db.seat_chart,
          attributes: ["seat_no"],
          where: { is_deleted: 0 },
          required: false,
        },
      ],
    });

    const finalData = data.map((tour) => {
      let bookedSeatsSet = new Set();

      if (tour.seat_charts && tour.seat_charts.length > 0) {
        tour.seat_charts.forEach((row) => {
          if (row.seat_no) {
            const seats = row.seat_no.split(",");

            seats.forEach((seat) => {
              bookedSeatsSet.add(seat.trim());
            });
          }
        });
      }

      const bookedSeats = bookedSeatsSet.size;
      const totalSeats = parseInt(tour.seat_no) || 0;
      const availableSeats = totalSeats - bookedSeats;

      return {
        ...tour.toJSON(),
        booked_seats: bookedSeats,
        available_seats: availableSeats,
      };
    });

    res.send(finalData);
  } catch (err) {
    console.error("Error:", err);
    res.status(500).send({
      error: { message: err.message || "Something went wrong" },
    });
  }
};
// Update tourdates no--------------------------------------
// Update multiple tourdates records
exports.updateMultiple = async (req, res) => {
  const dataArray = req.body.tourdates;
  const tour_id = req.params.tour_id;
  try {
    const existingtourdates = await tourdates.findAll({
      where: {
        tour_id: tour_id,
      },
    });
    const existingIds = existingtourdates.map((route) => route.id);
    // Identify IDs to remove and IDs to update
    const idsToRemove = existingIds.filter(
      (id) => !dataArray.some((data) => data.id === id),
    );
    const idsToUpdate = dataArray.filter((data) =>
      existingIds.includes(data.id),
    );
    // Remove tourdates records with IDs that need to be removed
    if (idsToRemove.length > 0) {
      await tourdates.destroy({
        where: {
          id: idsToRemove,
          tour_id: tour_id,
        },
      });
    }
    // Update existing tourdates records
    for (const data of idsToUpdate) {
      await tourdates.update(
        {
          tour_id: data.tour_id,
          tour_type: data.tour_type,
          ac_nonac: data.ac_nonac,
          dates: data.dates,
          tour_time: data.tour_time,
          tour_manager: data.tour_manager,
          cook: data.cook,
          bus_travel: data.bus_travel,
          bus_type: data.bus_type,
          seat_no: data.seat_no,
          seat_position: data.seat_position,
          upper_deck_bus_type: data.upper_deck_bus_type,
          upper_deck_seat_no: data.upper_deck_seat_no,
          upper_deck_seat_position: data.upper_deck_seat_position,
          bus_number: data.bus_number,
          driver_name: data.driver_name,
          driver_mobile: data.driver_mobile,
          conductor_name: data.conductor_name,
          conductor_mobile: data.conductor_mobile,
        },
        {
          where: {
            id: data.id,
            tour_id: tour_id,
          },
        },
      );
    }
    // Create new tourdates records for IDs that need to be added
    const idsToAdd = dataArray.filter((data) => !existingIds.includes(data.id));
    for (const data of idsToAdd) {
      await tourdates.create({
        tour_id: data.tour_id,
        tour_type: data.tour_type,
        ac_nonac: data.ac_nonac,
        dates: data.dates,
        tour_time: data.tour_time,
        tour_manager: data.tour_manager,
        cook: data.cook,
        bus_travel: data.bus_travel,
        bus_type: data.bus_type,
        seat_no: data.seat_no,
        seat_position: data.seat_position,
        upper_deck_bus_type: data.upper_deck_bus_type,
        upper_deck_seat_no: data.upper_deck_seat_no,
        upper_deck_seat_position: data.upper_deck_seat_position,
        bus_number: data.bus_number,
        driver_name: data.driver_name,
        driver_mobile: data.driver_mobile,
        conductor_name: data.conductor_name,
        conductor_mobile: data.conductor_mobile,
      });
    }
    res.send({
      message: "Tour Date records have been updated successfully.",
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
