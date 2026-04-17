const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const clients_management = db.clients_management;
const clients_booking_data = db.clients_booking_data;
const tourManagement = db.tourManagement;
const package = db.package;
const { Validator } = require("node-input-validator");

// Get All Data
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
        email: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        mobile_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        address: {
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
    } else if (req.body.order[0].column == 1) {
      orderColumn = "email";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "mobile_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "address";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "name";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  clients_management
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "name", "email", "address", "mobile_no"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (clients_Management) => {
      clients_management
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: clients_Management,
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

exports.findDetail = async (req, res) => {
  try {
    const client = await clients_management.findByPk(req.params.id, {
      attributes: ["id", "name", "email", "mobile_no", "address"], // Fetch client details
      include: [
        {
          model: clients_booking_data,
          as: "bookings",
          required: false,
          include: [
            {
              model: tourManagement,
              as: "tour",
              attributes: ["tour_name"], // Fetch only tour_name
            },
            {
              model: package,
              as: "package",
              attributes: ["package_name"], // Fetch only package_name
            },
          ],
        },
      ],
    });

    if (!client) {
      return res.status(404).send({
        error: { message: "Data not found." },
      });
    }

    // **Process Response to Separate Tour & Package Bookings**
    let tour_bookings = [];
    let package_bookings = [];

    if (client.bookings && client.bookings.length > 0) {
      client.bookings.forEach((booking) => {
        if (booking.tour) {
          tour_bookings.push({
            id: booking.id,
            tour_name: booking.tour.tour_name,
            date: booking.booking_date, // Assuming date exists in clients_booking_data
          });
        }
        if (booking.package) {
          package_bookings.push({
            id: booking.id,
            package_name: booking.package.package_name,
            date: booking.booking_date,
          });
        }
      });
    }

    // **Final Response Format**
    res.send({
      id: client.id,
      name: client.name,
      email: client.email,
      mobile_no: client.mobile_no,
      address: client.address,
      tour_bookings,
      package_bookings,
    });
  } catch (err) {
    res.status(500).send({
      error: { message: err.message || "Something went wrong" },
    });
  }
};

// Delete Client
exports.delete = (req, res) => {
  clients_management
    .findByPk(req.params.id)
    .then((Client) => {
      if (!Client) {
        res.status(300).send({
          error: { message: "Data not Found" },
        });
      } else {
        Client.update({
          is_deleted: 1,
        })
          .then(function (updatedData) {
            if (updatedData) {
              res.send({
                message: "Client has been deleted successfully.",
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
