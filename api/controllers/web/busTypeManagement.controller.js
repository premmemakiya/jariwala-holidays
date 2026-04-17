const config = require("../../config/config.js");
const db = require("../../models");
const Op = db.Op;
const busTypeManagement = db.busTypeManagement;
const { Validator } = require("node-input-validator");

// Get All busTypemanagement
exports.findAllActiveData = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        travel_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        owner_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        owner_mobile: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_person: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_person_mobile: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        address: {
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
      {
        pincode: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        bus_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        bus_capacity: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        seat_position: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        upper_deck_bus_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        upper_deck_bus_capacity: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        upper_deck_seat_position: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        bus_rate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "travel_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "travel_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "owner_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = " owner_mobile";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "contact_person";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "contact_person_mobile";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "address";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "state_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "city_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "pincode";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "bus_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "bus_capacity";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 11) {
      orderColumn = "seat_position";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 12) {
      orderColumn = "upper_deck_bus_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 13) {
      orderColumn = "upper_deck_bus_capacity";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 14) {
      orderColumn = "upper_deck_seat_position";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "bus_rate";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  busTypeManagement
    .findAll({
      where: {
        is_deleted: 0,
        is_active: 1,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "travel_name",
        "owner_name",
        "owner_mobile",
        "contact_person",
        "contact_person_mobile",
        "address",
        "state_id",
        "city_id",
        "pincode",
        "bus_type",
        "bus_capacity",
        "seat_position",
        "upper_deck_bus_type",
        "upper_deck_bus_capacity",
        "upper_deck_seat_position",
        "bus_rate",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (busTypemanagement) => {
      busTypeManagement
        .count({
          where: {
            is_deleted: 0,
            is_active: 1,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: busTypemanagement,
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

// Get All busTypemanagement
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        travel_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        owner_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        owner_mobile: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_person: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_person_mobile: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        address: {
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
      {
        pincode: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        bus_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        bus_capacity: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        seat_position: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        upper_deck_bus_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        upper_deck_bus_capacity: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        upper_deck_seat_position: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        bus_rate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "travel_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "travel_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "owner_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = " owner_mobile";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "contact_person";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "contact_person_mobile";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "address";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "state_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "city_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "pincode";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "bus_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "bus_capacity";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 11) {
      orderColumn = "seat_position";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "upper_deck_bus_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "upper_deck_bus_capacity";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 11) {
      orderColumn = "upper_deck_seat_position";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "bus_rate";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  busTypeManagement
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "travel_name",
        "owner_name",
        "owner_mobile",
        "contact_person",
        "contact_person_mobile",
        "address",
        "state_id",
        "city_id",
        "pincode",
        "bus_type",
        "bus_capacity",
        "seat_position",
        "upper_deck_bus_type",
        "upper_deck_bus_capacity",
        "upper_deck_seat_position",
        "bus_rate",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (busTypemanagement) => {
      busTypeManagement
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: busTypemanagement,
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
  busTypeManagement
    .findAll({
      attributes: [
        "id",
        "travel_name",
        "owner_name",
        "owner_mobile",
        "contact_person",
        "contact_person_mobile",
        "address",
        "state_id",
        "city_id",
        "pincode",
        "bus_type",
        "bus_capacity",
        "seat_position",
        "bus_rate",
        "upper_deck_bus_type",
        "upper_deck_bus_capacity",
        "upper_deck_seat_position",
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

// Get Single busTypemanagement Detail
exports.findDetail = (req, res) => {
  busTypeManagement
    .findByPk(req.params.id)
    .then(async (busTypemanagementResult) => {
      if (busTypemanagementResult) {
        res.send(busTypemanagementResult);
      } else {
        res.status(300).send({
          error: { message: "busTypemanagement not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create busTypemanagement
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    travel_name: "required",
    owner_name: "required",
    owner_mobile: "required",
    contact_person: "required",
    contact_person_mobile: "required",
    state_id: "required",
    city_id: "required",
    bus_type: "required",
    bus_capacity: "required",
    seat_position: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  busTypeManagement
    .findOne({
      where: {
        travel_name: data.travel_name,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Travel name already in use!" },
        });
      } else {
        busTypeManagement
          .create({
            travel_name: data.travel_name,
            owner_name: data.owner_name,
            owner_mobile: data.owner_mobile,
            contact_person: data.contact_person,
            contact_person_mobile: data.contact_person_mobile,
            address: data.address,
            state_id: data.state_id,
            city_id: data.city_id,
            pincode: data.pincode,
            bus_type: data.bus_type,
            bus_capacity: data.bus_capacity,
            seat_position: data.seat_position,
            upper_deck_bus_type: data.upper_deck_bus_type,
            upper_deck_bus_capacity: data.upper_deck_bus_capacity,
            upper_deck_seat_position: data.upper_deck_seat_position,
            bus_rate: data.bus_rate,
            is_active: data.is_active,
            is_upper_deck: data.is_upper_deck,
          })
          .then(function (addedbusTypemanagement) {
            if (addedbusTypemanagement) {
              res.send({
                message: "Travel has been added successfully.",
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

// Get Single busTypemanagement
exports.findOne = (req, res) => {
  busTypeManagement
    .findByPk(req.params.id)
    .then((busTypemanagementResult) => {
      if (busTypemanagementResult) {
        res.send(busTypemanagementResult);
      } else {
        res.status(300).send({
          error: { message: "Travel not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update busTypemanagement
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    travel_name: "required",
    owner_name: "required",
    owner_mobile: "required",
    contact_person: "required",
    contact_person_mobile: "required",
    state_id: "required",
    city_id: "required",
    bus_type: "required",
    bus_capacity: "required",
    seat_position: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  busTypeManagement
    .findByPk(req.params.id)
    .then((existbusTypemanagement) => {
      if (!existbusTypemanagement) {
        res.status(300).send({
          error: { message: "Travel not Found" },
        });
      } else {
        existbusTypemanagement
          .update({
            travel_name: data.travel_name,
            owner_name: data.owner_name,
            owner_mobile: data.owner_mobile,
            contact_person: data.contact_person,
            contact_person_mobile: data.contact_person_mobile,
            address: data.address,
            state_id: data.state_id,
            city_id: data.city_id,
            pincode: data.pincode,
            bus_type: data.bus_type,
            bus_capacity: data.bus_capacity,
            seat_position: data.seat_position,
            upper_deck_bus_type: data.upper_deck_bus_type,
            upper_deck_bus_capacity: data.upper_deck_bus_capacity,
            upper_deck_seat_position: data.upper_deck_seat_position,
            bus_rate: data.bus_rate,
            is_active: data.is_active,
            is_upper_deck: data.is_upper_deck,
          })
          .then(function (updatedbusTypemanagement) {
            if (updatedbusTypemanagement) {
              if (updatedbusTypemanagement) {
                res.send({
                  message: "Travel has been updated successfully.",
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

// Delete busTypemanagement
exports.delete = (req, res) => {
  busTypeManagement
    .findByPk(req.params.id)
    .then((busTypemanagement) => {
      if (!busTypemanagement) {
        res.status(300).send({
          error: { message: "Travel not Found" },
        });
      } else {
        busTypemanagement
          .update({
            is_deleted: 1,
          })
          .then(function (updatedbusTypemanagement) {
            if (updatedbusTypemanagement) {
              res.send({
                message: "Travel has been deleted successfully.",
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
