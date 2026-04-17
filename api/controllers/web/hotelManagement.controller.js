const config = require("../../config/config.js");
const db = require("../../models");
const hotelManagement = db.hotelManagement;
const { Validator } = require("node-input-validator");
const Op = db.Op;

// Get All hotelmanagement
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        hotel_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        hotel_category: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        address: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        pincode: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        contact_person_1: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        mobile_1: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        phone: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        email: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        kitchen_rate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        season_rate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        off_season_rate: {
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

  var orderColumn = "hotel_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "hotel_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "hotel_category";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "address";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "pincode";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "contact_person_1";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "mobile_1";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "phone";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "email";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "kitchen_rate";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "season_rate";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "off_season_rate";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "city_id";
      order = req.body.order[0].dir.toUpperCase();
    }
  }
  hotelManagement
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "hotel_name",
        "hotel_category",
        "address",
        "pincode",
        "contact_person_1",
        "mobile_1",
        "phone",
        "email",
        "kitchen_rate",
        "season_rate",
        "off_season_rate",
        "city_id",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (hotelmanagement) => {
      hotelManagement
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: hotelmanagement,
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
  hotelManagement
    .findAll({
      attributes: [
        "id",
        "hotel_name",
        "hotel_category",
        "address",
        "pincode",
        "contact_person_1",
        "mobile_1",
        "phone",
        "email",
        "kitchen_rate",
        "season_rate",
        "off_season_rate",
        "city_id",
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

// Get Single hotelmanagement Detail
exports.findDetail = (req, res) => {
  hotelManagement
    .findByPk(req.params.id)
    .then(async (hotelmanagementResult) => {
      if (hotelmanagementResult) {
        res.send(hotelmanagementResult);
      } else {
        res.status(300).send({
          error: { message: "Hotel Management not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create hotelmanagement
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    hotel_category: "required",
    hotel_name: "required",
    address: "required",
    city_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  hotelManagement
    .create({
      hotel_category: data.hotel_category,
      hotel_name: data.hotel_name,
      address: data.address,
      pincode: data.pincode,
      contact_person_1: data.contact_person_1,
      mobile_1: data.mobile_1,
      phone: data.phone,
      email: data.email,
      kitchen_rate: data.kitchen_rate,
      season_rate: data.season_rate,
      off_season_rate: data.off_season_rate,
      city_id: data.city_id,
    })
    .then(function (addedhotelmanagement) {
      if (addedhotelmanagement) {
        res.send({
          message: "Hotel has been added successfully.",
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

// ------------------Get Single hotelmanagement---------------
exports.findOne = (req, res) => {
  hotelManagement
    .findByPk(req.params.id)
    .then((hotelmanagementResult) => {
      if (hotelmanagementResult) {
        res.send(hotelmanagementResult);
      } else {
        res.status(300).send({
          error: { message: "Hotel Management not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update hotelmanagement
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    hotel_category: "required",
    hotel_name: "required",
    address: "required",
    city_id: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  hotelManagement
    .findByPk(req.params.id)
    .then((existhotelmanagement) => {
      if (!existhotelmanagement) {
        res.status(300).send({
          error: { message: "Hotel Management not Found" },
        });
      } else {
        existhotelmanagement
          .update({
            hotel_category: data.hotel_category,
            hotel_name: data.hotel_name,
            address: data.address,
            pincode: data.pincode,
            contact_person_1: data.contact_person_1,
            mobile_1: data.mobile_1,
            phone: data.phone,
            email: data.email,
            kitchen_rate: data.kitchen_rate,
            season_rate: data.season_rate,
            off_season_rate: data.off_season_rate,
            city_id: data.city_id,
          })
          .then(function (updatedhotelmanagement) {
            if (updatedhotelmanagement) {
              if (updatedhotelmanagement) {
                res.send({
                  message: "Hotel has been updated successfully.",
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

//------------------ Delete hotelmanagement
exports.delete = (req, res) => {
  hotelManagement
    .findByPk(req.params.id)
    .then((hotelmanagement) => {
      if (!hotelmanagement) {
        res.status(300).send({
          error: { message: "Hotel Management not Found" },
        });
      } else {
        hotelmanagement
          .update({
            is_deleted: 1,
          })
          .then(function (updatedhotelmanagement) {
            if (updatedhotelmanagement) {
              res.send({
                message: "Hotel Management has been deleted successfully.",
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
