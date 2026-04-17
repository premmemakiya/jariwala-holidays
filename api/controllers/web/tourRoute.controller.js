const config = require("../../config/config.js");
const db = require("../../models");
const Op = db.Op;
const tour_route = db.tour_route;
const { Validator } = require("node-input-validator");
// Get All tour_route
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        route_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        place: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        hotel_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_person: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        total_room: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        total_night_halt: {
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

  var orderColumn = "route_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "route_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "place";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "hotel_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "contact_person";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "contact_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "total_room";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "total_night_halt";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "tour_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  tour_route
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "route_name",
        "date",
        "place",
        "hotel_name",
        "contact_person",
        "contact_no",
        "total_room",
        "total_night_halt",
        "tour_id",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      // limit: req.body.length,
      subQuery: false,
    })
    .then(async (tourroute) => {
      tour_route
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: tourroute,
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
  tour_route
    .findAll({
      attributes: [
        "id",
        "route_name",
        "date",
        "place",
        "hotel_name",
        "contact_person",
        "contact_no",
        "total_room",
        "total_night_halt",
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

// Get Single tour_route Detail
exports.findDetail = (req, res) => {
  tour_route
    .findByPk(req.params.id)
    .then(async (tour_routeResult) => {
      if (tour_routeResult) {
        res.send(tour_routeResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Route not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create tour_route
exports.create = async (req, res) => {
  const dataArray = req.body.tourroutes; // Assuming you receive an array of data
  // You can use Promise.all to handle multiple async operations
  Promise.all(
    dataArray.map(async (data) => {
      const v = new Validator(data, {
        route_name: "required",
        date: "required",
        place: "required",
        contact_person: "required",
        contact_no: "required",
        tour_id: "required",
      });
      const matched = await v.check();
      if (!matched) {
        return Promise.reject({ error: { message: v.errors } });
      }
      // Create a new tour_route record
      return tour_route.create({
        route_name: data.route_name,
        date: data.date,
        place: data.place,
        hotel_name: data.hotel_name,
        contact_person: data.contact_person,
        contact_no: data.contact_no,
        total_room: data.total_room,
        total_night_halt: data.total_night_halt,
        tour_id: data.tour_id,
      });
    })
  )
    .then((addedtour_route) => {
      res.send({
        message: "Tour Route records have been added successfully.",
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

// Get Single tour_route
exports.findOne = (req, res) => {
  tour_route
    .findByPk(req.params.id)
    .then((tour_routeResult) => {
      if (tour_routeResult) {
        res.send(tour_routeResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Route not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update tour_route
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    route_name: "required",
    date: "required",
    place: "required",
    contact_person: "required",
    contact_no: "required",
    tour_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  tour_route
    .findByPk(req.params.id)
    .then((existtour_route) => {
      if (!existtour_route) {
        res.status(300).send({
          error: { message: "Tour Route not Found" },
        });
      } else {
        existtour_route
          .update({
            route_name: data.route_name,
            date: data.date,
            place: data.place,
            hotel_name: data.hotel_name,
            contact_person: data.contact_person,
            contact_no: data.contact_no,
            total_room: data.total_room,
            total_night_halt: data.total_night_halt,
            tour_id: data.tour_id,
          })
          .then(function (updatedtour_route) {
            if (updatedtour_route) {
              if (updatedtour_route) {
                res.send({
                  message: "Tour Route has been updated successfully.",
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

// Delete tour_route
exports.delete = (req, res) => {
  tour_route
    .findByPk(req.params.id)
    .then((tour_route) => {
      if (!tour_route) {
        res.status(300).send({
          error: { message: "Tour Route not Found" },
        });
      } else {
        tour_route
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtour_route) {
            if (updatedtour_route) {
              res.send({
                message: "Tour Route has been deleted successfully.",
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

// ---------------get tour  data-------------
exports.findtourNo = (req, res) => {
  tour_route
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

// Update tour_route no--------------------------------------
// Update multiple tour_route records
exports.updateMultiple = async (req, res) => {
  const dataArray = req.body.tourroutes;
  const tour_id = req.params.tour_id;
  try {
    const existingTourRoutes = await tour_route.findAll({
      where: {
        tour_id: tour_id,
      },
    });
    const existingIds = existingTourRoutes.map((route) => route.id);
    // Identify IDs to remove and IDs to update
    const idsToRemove = existingIds.filter(
      (id) => !dataArray.some((data) => data.id === id)
    );
    const idsToUpdate = dataArray.filter((data) =>
      existingIds.includes(data.id)
    );
    // Remove tour_route records with IDs that need to be removed
    if (idsToRemove.length > 0) {
      await tour_route.destroy({
        where: {
          id: idsToRemove,
          tour_id: tour_id,
        },
      });
    }
    // Update existing tour_route records
    for (const data of idsToUpdate) {
      await tour_route.update(
        {
          route_name: data.route_name,
          date: data.date,
          place: data.place,
          hotel_name: data.hotel_name,
          contact_person: data.contact_person,
          contact_no: data.contact_no,
          total_room: data.total_room,
          total_night_halt: data.total_night_halt,
        },
        {
          where: {
            id: data.id,
            tour_id: tour_id,
          },
        }
      );
    }
    // Create new tour_route records for IDs that need to be added
    const idsToAdd = dataArray.filter((data) => !existingIds.includes(data.id));
    for (const data of idsToAdd) {
      await tour_route.create({
        route_name: data.route_name,
        tour_id: tour_id,
        date: data.date,
        place: data.place,
        hotel_name: data.hotel_name,
        contact_person: data.contact_person,
        contact_no: data.contact_no,
        total_room: data.total_room,
        total_night_halt: data.total_night_halt,
      });
    }

    res.send({
      message: "Tour Route records have been updated successfully.",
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

// Get All tour_route
exports.findAllTourRouteData = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        route_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        place: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        hotel_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_person: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        total_room: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        total_night_halt: {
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

  var orderColumn = "route_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "route_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "place";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "hotel_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "contact_person";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "contact_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "total_room";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "total_night_halt";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "tour_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  tour_route
    .findAll({
      where: {
        tour_id: req.params.tour_id,
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "route_name",
        "date",
        "place",
        "hotel_name",
        "contact_person",
        "contact_no",
        "total_room",
        "total_night_halt",
        "tour_id",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      // limit: req.body.length,
      subQuery: false,
    })
    .then(async (tourroute) => {
      tour_route
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: tourroute,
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
