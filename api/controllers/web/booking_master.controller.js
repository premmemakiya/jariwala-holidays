const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const booking_master = db.booking_master;
const seat_chart = db.seat_chart;
const { Sequelize } = require("sequelize");
const { Validator } = require("node-input-validator");
const booking_pricing = db.booking_pricing;
const booking_extra_child = db.booking_extra_child;
const tourManagement = db.tourManagement;
const tourdates = db.tourdates;

const activityLogger = require("./activitylogs.controller");

// Get All booking_master
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        tour_date_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        seat_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        Passenger_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        gender: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        user_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "tour_date_id";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "tour_date_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "seat_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "Passenger_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "user_id";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "gender";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  booking_master
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "tour_date_id",
        "seat_no",
        "Passenger_name",
        "gender",
        "user_id",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      //limit: req.body.length,
      subQuery: false,
    })
    .then(async (bookingmaster) => {
      booking_master
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: bookingmaster,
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
  booking_master
    .findAll({
      attributes: [
        "id",
        "tour_date_id",
        "seat_no",
        "Passenger_name",
        "gender",
        "user_id",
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

// Get Single booking_master Detail
exports.findDetail = (req, res) => {
  booking_master
    .findByPk(req.params.id)
    .then(async (bookingMasterResult) => {
      if (bookingMasterResult) {
        res.send(bookingMasterResult);
      } else {
        res.status(300).send({
          error: { message: "Booking-Detail not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// // Create booking_master
// exports.create = async (req, res) => {
//   const data = req.body;

//   const v = new Validator(data, {
//     tour_date_id: "required",
//     seat_no: "required",
//     Passenger_name: "required",
//     gender: "required",
//   });
//   const matched = await v.check();
//   if (!matched) {
//     return res.status(300).send(v.errors);
//   }
//   booking_master
//     .findOne({
//       where: {
//         seat_no: data.seat_no,
//         is_deleted: 0,
//       },
//     })
//     .then(async (nameResult) => {
//       if (nameResult) {
//         res.status(300).send({
//           error: { message: "Seat-No already Book!" },
//         });
//       } else {
//         booking_master
//           .create({
//             tour_date_id: data.tour_date_id,
//             seat_no: data.seat_no,
//             Passenger_name: data.Passenger_name,
//             gender: data.gender,
//           })
//           .then(function (addedbookingMaster) {
//             if (addedbookingMaster) {
//               res.send({
//                 message: "Booking successfully.",
//               });
//             } else {
//               res.status(300).send({
//                 error: {
//                   message: "Something went wrong, Please try again.",
//                 },
//               });
//             }
//           })
//           .catch((err) => {
//             res.status(300).send({
//               error: { message: err.message || "Something went wrong" },
//             });
//           });
//       }
//     })
//     .catch((err) => {
//       res.status(300).send({
//         error: { message: err.message || "Something went wrong" },
//       });
//     })
//     .catch((err) => {
//       res.status(300).send({
//         error: { message: err.message || "Something went wrong" },
//       });
//     });
// };

exports.updateMultiple = async (req, res) => {
  const dataArray = req.body;
  const seatno = req.params.seat_no;
  try {
    const existingTourRate = await booking_master.findAll({
      where: {
        seat_no: seatno,
      },
    });
    const existingIds = existingTourRate.map((route) => route.id);
    const idsToRemove = existingIds.filter(
      (id) => !dataArray.some((data) => data.id === id),
    );
    const idsToUpdate = dataArray.filter((data) =>
      existingIds.includes(data.id),
    );
    if (idsToRemove.length > 0) {
      await booking_master.destroy({
        where: {
          id: idsToRemove,
          seat_no: seatno,
        },
      });
    }
    for (const data of idsToUpdate) {
      await booking_master.update(
        {
          tour_date_id: data.tour_date_id,
          seat_no: data.seat_no,
          Passenger_name: data.Passenger_name,
          gender: data.gender,
          user_id: data.user_id,
        },
        {
          where: {
            id: data.id,
            seat_no: seatno,
          },
        },
      );
    }
    const idsToAdd = dataArray.filter((data) => !existingIds.includes(data.id));
    for (const data of idsToAdd) {
      await booking_master.create({
        tour_date_id: data.tour_date_id,
        seat_no: data.seat_no,
        Passenger_name: data.Passenger_name,
        gender: data.gender,
        user_id: data.user_id,
      });
    }
    res.send({
      message: "Booking successfully.",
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

exports.create = async (req, res) => {
  const dataArray = req.body; // Assuming you receive an array of data
  // You can use Promise.all to handle multiple async operations
  Promise.all(
    dataArray.map(async (data) => {
      const v = new Validator(data, {
        tour_date_id: "required",
        seat_no: "required",
        Passenger_name: "required",
        gender: "required",
        user_id: "required",
      });
      const matched = await v.check();
      if (!matched) {
        return res.status(300).send(v.errors);
      }
      if ("tour_date_id" in data) {
        const seatResult = await booking_master.findOne({
          where: {
            tour_date_id: data.tour_date_id,
            seat_no: data.seat_no,
            is_deleted: 0,
          },
        });
        if (seatResult) {
          booking_master.update(
            {
              tour_date_id: data.tour_date_id,
              seat_no: data.seat_no,
              Passenger_name: data.Passenger_name,
              gender: data.gender,
              user_id: data.user_id,
            },
            {
              where: {
                id: data.id,
              },
            },
          );
        } else {
          return booking_master.create({
            tour_date_id: data.tour_date_id,
            seat_no: data.seat_no,
            Passenger_name: data.Passenger_name,
            gender: data.gender,
            user_id: data.user_id,
          });
        }
      }
    }),
  )
    .then((addedbooking) => {
      // activity logger
      const userId = req.body.user ? req.body.user.id : "System";
      activityLogger.recordLog(
        userId,
        "Booking",
        "TOUR_BOOKING",
        `Tour booked for passenger(s)`,
        req,
      );
      res.send({ message: "Booking successfully." });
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

// exports.create = async (req, res) => {
//   const dataArray = req.body; // Assuming you receive an array of data
//   // You can use Promise.all to handle multiple async operations
//   Promise.all(
//     dataArray.map(async (data) => {
//       const v = new Validator(data, {
//         tour_date_id: "required",
//         seat_no: "required",
//         Passenger_name: "required",
//         gender: "required",
//         user_id: "required",
//       });
//       const matched = await v.check();
//       if (!matched) {
//         return Promise.reject({ error: { message: v.errors } });
//       }
//       if ("tour_date_id" in data) {
//         const seatResult = await booking_master.findOne({
//           where: {
//             tour_date_id: data.tour_date_id,
//             seat_no: data.seat_no,
//             is_deleted: 0,
//           },
//         });
//         if (seatResult) {
//           return Promise.reject({
//             error: { message: "Seat-No already booked for the given tour!" },
//           });
//         }
//       }
//       // Create a new booking_master record
//       return booking_master.create({
//         tour_date_id: data.tour_date_id,
//         seat_no: data.seat_no,
//         Passenger_name: data.Passenger_name,
//         gender: data.gender,
//         user_id: data.user_id,
//       });
//     })
//   )
//     .then((addedbooking) => {
//       res.send({ message: "Booking successfully." });
//     })
//     .catch((err) => {
//       if (err.error) {
//         res.status(300).send(err);
//       } else {
//         res.status(300).send({
//           error: { message: err.message || "Something went wrong" },
//         });
//       }
//     });
// };

// Get Single booking_master
exports.findOne = (req, res) => {
  booking_master
    .findByPk(req.params.id)
    .then((bookingMasterResult) => {
      if (bookingMasterResult) {
        res.send(bookingMasterResult);
      } else {
        res.status(300).send({
          error: { message: "Booking-Detail not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

exports.findOnebyNumber = (req, res) => {
  const { seat_no, tour_date_id } = req.params;

  booking_master
    .findOne({
      where: {
        seat_no: seat_no,
        tour_date_id: tour_date_id,
        is_deleted: 0,
      },
    })
    .then((bookingMasterResult) => {
      if (bookingMasterResult) {
        res.send(bookingMasterResult);
      } else {
        res.status(404).send({
          error: {
            message:
              "Booking-Detail not found for the specified seat and tour.",
          },
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        error: {
          message:
            err.message ||
            "Something went wrong while fetching the booking detail.",
        },
      });
    });
};

// Update booking_master
exports.update = async (req, res) => {
  const data = req.body;

  const v = new Validator(data, {
    tour_date_id: "required",
    seat_no: "required",
    Passenger_name: "required",
    gender: "required",
    user_id: "required",
  });
  const matched = await v.check();

  if (!matched) {
    return res.status(300).send(v.errors);
  }
  booking_master
    .findByPk(req.params.id)
    .then((existbookingMaster) => {
      if (!existbookingMaster) {
        res.status(300).send({
          error: { message: "Booking-Detail not Found" },
        });
      } else {
        existbookingMaster
          .update({
            tour_date_id: data.tour_date_id,
            seat_no: data.seat_no,
            Passenger_name: data.Passenger_name,
            gender: data.gender,
            user_id: data.user_id,
          })
          .then(function (updatedbookingMaster) {
            if (updatedbookingMaster) {
              if (updatedbookingMaster) {
                activityLogger.recordLog(
                  req.body.user ? req.body.user.id : data.user_id,
                  "Tour_Booking",
                  "UPDATE",
                  `Booking detail updated for Passenger: ${data.Passenger_name}, Seat: ${data.seat_no}`,
                  req,
                );
                res.send({
                  message: "Booking-Detail has been updated successfully.",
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

// Delete booking_master
exports.delete = (req, res) => {
  booking_master
    .findByPk(req.params.id)
    .then((booking_master) => {
      if (!booking_master) {
        res.status(300).send({
          error: { message: "Booking-Detail not Found" },
        });
      } else {
        booking_master
          .update({
            is_deleted: 1,
          })
          .then(function (updatedbookingMaster) {
            if (updatedbookingMaster) {
              activityLogger.recordLog(
                req.body.user ? req.body.user.id : "System",
                "Tour_Booking",
                "DELETE",
                `Booking record deleted for ID: ${req.params.id}`,
                req,
              );
              res.send({
                message: "Booking-Detail has been deleted successfully.",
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

// Delete booking
exports.deletebooking = (req, res) => {
  const { seat_no, tour_date_id } = req.params;

  booking_master
    .findOne({
      where: {
        seat_no: seat_no,
        tour_date_id: tour_date_id,
        is_deleted: 0,
      },
    })
    .then(async (bookingMaster) => {
      if (!bookingMaster) {
        return res.status(300).send({
          error: { message: "Booking-Detail not Found" },
        });
      }

      const transaction = await db.sequelize.transaction();

      try {
        // 👉 Basic data
        const seatChartId = bookingMaster.seat_chart_id;
        const passengerName =
          bookingMaster.Passenger_name || "Unknown Passenger";

        let tourName = "Unknown Tour";
        let tourDate = "Unknown Date";
        let seatChart = "";
        if (seatChartId) {
          seatChart = await seat_chart.findOne({
            where: { id: seatChartId, is_deleted: 0 },
            transaction,
          });

          if (seatChart) {
            // ✅ Get Tour Date + Tour ID from tourdates
            let tourDateData = null;

            if (seatChart.tour_date_id) {
              tourDateData = await tourdates.findByPk(seatChart.tour_date_id);

              tourDate = tourDateData?.dates || "Unknown Date";
            }

            // ✅ Get Tour Name using tour_id
            if (tourDateData && tourDateData.tour_id) {
              const tourData = await tourManagement.findByPk(
                tourDateData.tour_id,
              );

              tourName = tourData?.tour_name || "Unknown Tour";
            }

            // 👉 Update seat list
            const currentSeats = seatChart.seat_no
              ? seatChart.seat_no.split(",")
              : [];

            const updatedSeats = currentSeats.filter(
              (seat) => seat !== seat_no,
            );

            const updatedSeatsString = updatedSeats.join(",");

            const seatChartUpdateData = {
              seat_no: updatedSeatsString,
            };

            if (updatedSeats.length === 0) {
              seatChartUpdateData.is_deleted = 1;
            }

            await seat_chart.update(seatChartUpdateData, {
              where: { id: seatChartId },
              transaction,
            });
          }
        }

        // 👉 Delete booking_master
        await bookingMaster.update({ is_deleted: 1 }, { transaction });

        await transaction.commit();
        const finalUserId = req.user?.id || seatChart.user_id || "System";
        // ✅ FINAL PERFECT MESSAGE
        await activityLogger.recordLog(
          finalUserId || null,
          "Booking",
          "CANCEL_BOOKING",
          `Booking cancelled: Seat ${seat_no} for ${passengerName} on ${tourDate} in ${tourName}`,
          req,
        );

        res.send({
          message: `Booking cancelled successfully: Seat ${seat_no} for ${passengerName} on ${tourDate} in ${tourName}`,
        });
      } catch (err) {
        await transaction.rollback();

        res.status(300).send({
          error: {
            message: err.message || "Something went wrong, Please try again.",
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

// // Get All booking_master
exports.findAllData = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        tour_date_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        seat_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        Passenger_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        gender: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        user_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "tour_date_id";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "tour_date_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "seat_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "Passenger_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "user_id";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "gender";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  booking_master
    .findAll({
      where: {
        tour_date_id: req.params.tour_date_id,
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      include: [
        {
          model: seat_chart,
          as: "seat_chart",
          on: {
            [Op.and]: Sequelize.literal(`
              booking_master.tour_date_id = seat_chart.tour_date_id
              AND (
                FIND_IN_SET(booking_master.seat_no, seat_chart.seat_no) > 0
                OR booking_master.tour_date_id <> seat_chart.tour_date_id
              )
            `),
          },
          include: [
            {
              model: booking_extra_child,
              as: "booking_extra_child",
              required: false,
            },
          ],
        },
      ],
      attributes: [
        "id",
        "tour_date_id",
        "seat_no",
        "Passenger_name",
        "gender",
        "age",
        "user_id",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      //limit: req.body.length,
      subQuery: false,
    })
    .then(async (bookingmaster) => {
      booking_master
        .count({
          where: {
            tour_date_id: req.params.tour_date_id,
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: bookingmaster,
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

// // Get All booking_master
exports.findAllSeatNoData = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        tour_date_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        seat_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        Passenger_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        gender: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        user_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "tour_date_id";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "tour_date_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "seat_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "Passenger_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "user_id";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "gender";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  booking_master
    .findAll({
      where: {
        seat_no: req.params.seat_no,
        tour_date_id: req.params.tour_date_id,
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      include: [
        {
          model: seat_chart,
          as: "seat_chart",
          on: {
            [Op.and]: Sequelize.literal(`
            booking_master.tour_date_id = seat_chart.tour_date_id
            AND (
              FIND_IN_SET(booking_master.seat_no, seat_chart.seat_no) > 0
              OR booking_master.tour_date_id <> seat_chart.tour_date_id
            )
          `),
          },
          include: [
            {
              model: booking_pricing,
              as: "booking_pricing",
              required: false,
            },
            {
              model: booking_extra_child, // Include extra child data
              as: "booking_extra_child",
              required: false, // optional
            },
          ],
        },
      ],
      attributes: [
        "id",
        "tour_date_id",
        "seat_no",
        "Passenger_name",
        "gender",
        "age",
        "user_id",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      //limit: req.body.length,
      subQuery: false,
    })
    .then(async (bookingmaster) => {
      booking_master
        .count({
          where: {
            seat_no: req.params.seat_no,
            tour_date_id: req.params.tour_date_id,
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: bookingmaster,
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
