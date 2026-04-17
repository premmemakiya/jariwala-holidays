const config = require("../../config/config.js");
const db = require("../../models");
const enquiry = db.enquiry;
const package_booking = db.package_booking;
const seat_chart = db.seat_chart;

const { Validator } = require("node-input-validator");
const Op = db.Op;
const sequelize = db.sequelize;

// Get All enquiries
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        person_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        address: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        mobile: {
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
        city: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        occupation: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        enquiry_source: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        description: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        inquiry_handle_by: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "person_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "person_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "email";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "phone";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "mobile";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "status";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "mobile_1";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "contact_person_2";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "mobile_2";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "phone";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "email";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "city";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 11) {
      orderColumn = "occupation";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 13) {
      orderColumn = "enquiry_source";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 14) {
      orderColumn = "description";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "inquiry_handle_by";
      order = req.body.order[0].dir.toUpperCase();
    }
  }
  enquiry
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "enquiry_id",
        "person_name",
        "tour_type",
        "address",
        "mobile",
        "phone",
        "email",
        "city",
        "occupation",
        "enquiry_source",
        "description",
        "inquiry_handle_by",
        "status",
        "customer_remark",
        "follow_up_handle_by",
        "follow_up_handle_datetime",
        "package",
      ],
      order: [
        [
          sequelize.literal(`CASE WHEN status = 'Pending' THEN 0 ELSE 1 END`),
          "ASC",
        ],
        [orderColumn, order],
      ],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (enquires) => {
      enquiry
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: enquires,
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
  enquiry
    .findAll({
      attributes: [
        "enquiry_id",
        "person_name",
        "tour_type",
        "address",
        "mobile",
        "phone",
        "email",
        "city",
        "occupation",
        "enquiry_source",
        "description",
        "inquiry_handle_by",
        "package",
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

// Get Single enquiry Detail
exports.findDetail = (req, res) => {
  enquiry
    .findByPk(req.params.enquiry_id)
    .then(async (enquiriesResult) => {
      if (enquiriesResult) {
        res.send(enquiriesResult);
      } else {
        res.status(300).send({
          error: { message: "Enquiry not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create enquiry
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    person_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  enquiry
    .create({
      person_name: data.person_name,
      tour_type: data.tour_type,
      address: data.address,
      mobile: data.mobile,
      phone: data.phone,
      email: data.email,
      city: data.city,
      occupation: data.occupation,
      enquiry_source: data.enquiry_source,
      description: data.description,
      inquiry_handle_by: data.inquiry_handle_by,
      package: data.package || "",
    })
    .then(function (addenquiries) {
      if (addenquiries) {
        res.send({
          message: "Enquiry has been added successfully.",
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

// Get Single enquiry
exports.findOne = (req, res) => {
  enquiry
    .findByPk(req.params.enquiry_id)
    .then((enquiriesResult) => {
      if (enquiriesResult) {
        res.send(enquiriesResult);
      } else {
        res.status(300).send({
          error: { message: "Enquiry not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update enquiry
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    person_name: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  enquiry
    .findByPk(req.params.enquiry_id)
    .then((existenquiry) => {
      if (!existenquiry) {
        res.status(300).send({
          error: { message: "Enquiry not Found" },
        });
      } else {
        existenquiry
          .update({
            person_name: data.person_name,
            tour_type: data.tour_type,
            address: data.address,
            mobile: data.mobile,
            phone: data.phone,
            email: data.email,
            city: data.city,
            occupation: data.occupation,
            enquiry_source: data.enquiry_source,
            description: data.description,
            inquiry_handle_by: data.inquiry_handle_by,
            package: data.package,
          })
          .then(function (updateenquiry) {
            if (updateenquiry) {
              if (updateenquiry) {
                res.send({
                  message: "Enquiry has been updated successfully.",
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

// Delete Enquiry
exports.delete = (req, res) => {
  enquiry
    .findByPk(req.params.enquiry_id)
    .then((enquiry) => {
      if (!enquiry) {
        res.status(300).send({
          error: { message: "Enquiry not Found" },
        });
      } else {
        enquiry
          .update({
            is_deleted: 1,
          })
          .then(function (updateenquiry) {
            if (updateenquiry) {
              res.send({
                message: "Enquiry has been deleted successfully.",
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

exports.update_followup = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    status: "required",
    customer_remark: "required",
    follow_up_handle_by: "required",
    follow_up_handle_datetime: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  enquiry
    .findByPk(req.params.enquiry_id)
    .then((existenquiry) => {
      if (!existenquiry) {
        res.status(300).send({
          error: { message: "Enquiry not Found" },
        });
      } else {
        existenquiry
          .update({
            status: data.status,
            customer_remark: data.customer_remark,
            follow_up_handle_by: data.follow_up_handle_by,
            follow_up_handle_datetime: data.follow_up_handle_datetime,
          })
          .then(function (updateenquiry) {
            if (updateenquiry) {
              if (updateenquiry) {
                res.send({
                  message: "FollowUp has been updated successfully.",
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
exports.getRecentLeadsAndPendingFollowUps = async (req, res) => {
  try {
    // Fetch recent leads (last 10 entries)
    const recentLeads = await enquiry.findAll({
      where: { is_deleted: 0 },
      attributes: [
        "enquiry_id",
        "person_name",
        "email",
        "tour_type",
        "package",
        "city",
        "status",
      ],
      order: [["enquiry_id", "DESC"]],
      limit: 3,
    });

    // Fetch pending follow-ups (where status is 'Pending')
    const pendingFollowUps = await enquiry.findAll({
      where: { status: "Pending", is_deleted: 0 },
      attributes: [
        "enquiry_id",
        "person_name",
        "tour_type",
        "mobile",
        "email",
        "enquiry_source",
        "package",
        "city",
        "customer_remark",
      ],
      order: [["tour_type", "ASC"]],
      limit: 2,
    });

    const pendingFollowUpsCount = await enquiry.count({
      where: { status: "Pending", is_deleted: 0 },
    });

    // Count of active seatchart records (where is_deleted = 0)
    const activeSeatChartCount = await seat_chart.count({
      where: { is_deleted: 0 },
    });

    // Count of active package bookings (where is_deleted = 0)
    const activePackageBookingCount = await package_booking.count({
      where: { is_deleted: 0 },
    });

    const pendingEnquiryCount = await enquiry.count({
      where: { status: "Pending", is_deleted: 0 },
    });

    // Count of converted inquiries
    const convertedEnquiryCount = await enquiry.count({
      where: { status: "Converted", is_deleted: 0 },
    });

    res.send({
      recentLeads,
      pendingFollowUps,
      pendingFollowUpsCount,
      activeSeatChartCount,
      activePackageBookingCount,
      pendingEnquiryCount,
      convertedEnquiryCount,
    });
  } catch (error) {
    res.status(500).send({
      error: { message: error.message || "Something went wrong" },
    });
  }
};
