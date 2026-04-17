const config = require("../../config/config.js");
const db = require("../../models");
const Op = db.Op;
const package_booking = db.package_booking;
const package_details = db.package;
const packagePaymentData = db.packagePaymentData;
const clients_management = db.clients_management;
const clients_booking_data = db.clients_booking_data;

const { Validator } = require("node-input-validator");

// Get All package_booking
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        booking_date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package_date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        days: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package_category: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        vehicles: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        check_in_date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        diparts_by: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        train_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        flight_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        bus_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        pick_up_date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        pick_up_time: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        pick_up_station: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        nights: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        meal_plan: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        ac_nonac: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        check_out_date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        coach_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        drop_date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        drop_time: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        drop_station: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        customer_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        address: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        mobile_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        phone_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        email: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        total_rooms: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        total_extra_bed: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        remarks: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        couple_seat: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        couple_seat_rate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        couple_seat_totalamount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        extraadult_seat: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        extraadult_seat_rate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        extraadult_seat_totalamount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        extrachild_seat: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        extrachild_seat_rate: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        extrachild_seat_totalamount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        total_amount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        gst: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        discount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        commission: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        extra: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        grand_total: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        advance_amount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        balance_amount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "booking_date";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "booking_date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "package_date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "days";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "package_category";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "vehicles";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "check_in_date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "diparts_by";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "train_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "pick_up_date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "pick_up_time";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "pick_up_station";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 13) {
      orderColumn = "nights";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 14) {
      orderColumn = "meal_plan";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 15) {
      orderColumn = "ac_nonac";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 16) {
      orderColumn = "check_out_date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 17) {
      orderColumn = "coach_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 18) {
      orderColumn = "drop_date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 19) {
      orderColumn = "drop_time";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 20) {
      orderColumn = "drop_station";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 21) {
      orderColumn = "customer_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 22) {
      orderColumn = "address";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 23) {
      orderColumn = "mobile_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 24) {
      orderColumn = "phone_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 27) {
      orderColumn = "email";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 28) {
      orderColumn = "total_rooms";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 29) {
      orderColumn = "total_extra_bed";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 30) {
      orderColumn = "remarks";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 32) {
      orderColumn = "couple_seat";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 33) {
      orderColumn = "couple_seat_rate";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 34) {
      orderColumn = "couple_seat_totalamount";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 35) {
      orderColumn = "extraadult_seat";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 36) {
      orderColumn = "extraadult_seat_rate";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 37) {
      orderColumn = "extraadult_seat_totalamount";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 38) {
      orderColumn = "extrachild_seat";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 39) {
      orderColumn = "extrachild_seat_rate";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 40) {
      orderColumn = "extrachild_seat_totalamount";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 41) {
      orderColumn = "total_amount";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 42) {
      orderColumn = "gst";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 43) {
      orderColumn = "discount";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 44) {
      orderColumn = "commission";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 45) {
      orderColumn = "extra";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 46) {
      orderColumn = "grand_total";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 47) {
      orderColumn = "advance_amount";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "balance_amount";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  package_booking
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "package_booking_id",
        "booking_date",
        "package_date",
        "days",
        "package_category",
        "vehicles",
        "check_in_date",
        "diparts_by",
        "train_no",
        "flight_no",
        "bus_no",
        "pick_up_date",
        "pick_up_time",
        "pick_up_station",
        "nights",
        "meal_plan",
        "ac_nonac",
        "check_out_date",
        "coach_no",
        "drop_date",
        "drop_time",
        "drop_station",
        "customer_name",
        "address",
        "mobile_no",
        "phone_no",
        "email",
        "total_rooms",
        "total_extra_bed",
        "remarks",
        "couple_seat",
        "couple_seat_rate",
        "couple_seat_totalamount",
        "extraadult_seat",
        "extraadult_seat_rate",
        "extraadult_seat_totalamount",
        "extrachild_seat",
        "extrachild_seat_rate",
        "extrachild_seat_totalamount",
        "total_amount",
        "gst",
        "discount",
        "commission",
        "extra",
        "grand_total",
        "advance_amount",
        "balance_amount",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (package_bookings) => {
      package_booking
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: package_bookings,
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
  package_booking
    .findAll({
      attributes: [
        "package_booking_id",
        "booking_date",
        "package_date",
        "days",
        "package_category",
        "vehicles",
        "check_in_date",
        "diparts_by",
        "train_no",
        "Flight_no",
        "bus_no",
        "pick_up_date",
        "pick_up_time",
        "pick_up_station",
        "nights",
        "meal_plan",
        "ac_nonac",
        "check_out_date",
        "coach_no",
        "drop_date",
        "drop_time",
        "drop_station",
        "customer_name",
        "address",
        "mobile_no",
        "phone_no",
        "email",
        "total_rooms",
        "total_extra_bed",
        "remarks",
        "couple_seat",
        "couple_seat_rate",
        "couple_seat_totalamount",
        "extraadult_seat",
        "extraadult_seat_rate",
        "extraadult_seat_totalamount",
        "extrachild_seat",
        "extrachild_seat_rate",
        "extrachild_seat_totalamount",
        "total_amount",
        "gst",
        "discount",
        "commission",
        "extra",
        "grand_total",
        "advance_amount",
        "balance_amount",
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

// Get Single Package_booking
exports.findDetail = (req, res) => {
  package_booking
    .findByPk(req.params.package_booking_id)
    .then(async (package_bookingResult) => {
      if (package_bookingResult) {
        res.send(package_bookingResult);
      } else {
        res.status(300).send({
          error: { message: "package-Booking Detail not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    booking_date: "required",
    package_id: "required",
    package_date: "required",
    days: "required",
    package_category: "required",
    ac_nonac: "required",
    customer_name: "required",
    mobile_no: "required",
    email: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }

  try {
    let nextReceiptNo = "JWT-PKG001"; // Moved here to be accessible outside the condition

    const addedPackageBooking = await package_booking.create({
      package_id: data.package_id,
      booking_handle_by: data.booking_handle_by,
      booking_date: data.booking_date,
      package_date: data.package_date,
      days: data.days,
      package_category: data.package_category,
      vehicles: data.vehicles,
      check_in_date: data.check_in_date,
      diparts_by: data.diparts_by,
      train_no: data.train_no,
      flight_no: data.flight_no,
      bus_no: data.bus_no,
      pick_up_date: data.pick_up_date,
      pick_up_time: data.pick_up_time,
      pick_up_station: data.pick_up_station,
      nights: data.nights,
      meal_plan: data.meal_plan,
      ac_nonac: data.ac_nonac,
      check_out_date: data.check_out_date,
      coach_no: data.coach_no,
      drop_date: data.drop_date,
      drop_time: data.drop_time,
      drop_station: data.drop_station,
      customer_name: data.customer_name,
      address: data.address,
      mobile_no: data.mobile_no,
      phone_no: data.phone_no,
      email: data.email,
      total_rooms: data.total_rooms,
      total_extra_bed: data.total_extra_bed,
      remarks: data.remarks,
      couple_seat: data.couple_seat,
      couple_seat_rate: data.couple_seat_rate,
      couple_seat_totalamount: data.couple_seat_totalamount,
      extraadult_seat: data.extraadult_seat,
      extraadult_seat_rate: data.extraadult_seat_rate,
      extraadult_seat_totalamount: data.extraadult_seat_totalamount,
      extrachild_seat: data.extrachild_seat,
      extrachild_seat_rate: data.extrachild_seat_rate,
      extrachild_seat_totalamount: data.extrachild_seat_totalamount,
      total_amount: data.total_amount,
      gst: data.gst,
      discount: data.discount,
      commission: data.commission,
      extra: data.extra,
      grand_total: data.grand_total,
      payment_mode: data.payment_mode,
      advance_amount: data.advance_amount,
      balance_amount: data.balance_amount,
    });

    if (addedPackageBooking) {
      if (data.advance_amount > 0) {
        const now = new Date();
        const formattedDate = now.toISOString().split("T")[0];
        const formattedTime = now.toTimeString().split(" ")[0];

        // Get the latest receipt_no and increment it
        const lastBooking = await packagePaymentData.findOne({
          order: [["created_at", "DESC"]],
          attributes: ["receipt_no"],
        });

        if (lastBooking && lastBooking.receipt_no) {
          const lastReceiptNo = lastBooking.receipt_no;
          const lastReceiptNumber = parseInt(
            lastReceiptNo.split("-PKG")[1],
            10
          );
          const incrementedNumber = (lastReceiptNumber + 1)
            .toString()
            .padStart(3, "0");
          nextReceiptNo = `JWT-PKG${incrementedNumber}`;
        }

        await packagePaymentData.create({
          receipt_no: nextReceiptNo,
          date: formattedDate,
          time: formattedTime,
          booking_data_id: addedPackageBooking.package_booking_id,
          payment_mode: data.payment_mode,
          payment_amount: data.advance_amount,
        });
      }

      let client = await clients_management.findOne({
        where: { mobile_no: data.mobile_no },
      });

      if (!client) {
        // If client does not exist, create new client entry
        client = await clients_management.create({
          name: data.customer_name,
          mobile_no: data.mobile_no,
          email: data.email,
          address: data.address,
        });
      }

      // Insert data into clients_booking_data
      await clients_booking_data.create({
        client_id: client.id, // Link with client ID
        booking_date: data.booking_date,
        package_id: data.package_id,
      });

      res.send({
        message: "Package booked successfully",
        receipt_no: nextReceiptNo,
      });
    } else {
      res.status(300).send({
        error: { message: "Something went wrong, please try again." },
      });
    }
  } catch (err) {
    res.status(300).send({
      error: { message: err.message || "Something went wrong." },
    });
  }
};

// Get Single package_booking
exports.findOne = (req, res) => {
  package_booking
    .findByPk(req.params.package_booking_id)
    .then((package_bookingResult) => {
      if (package_bookingResult) {
        res.send(package_bookingResult);
      } else {
        res.status(300).send({
          error: { message: "Package-Booking-Detail not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update package_booking
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    booking_date: "required",
    package_id: "required",
    package_id: "required",
    booking_date: "required",
    package_date: "required",
    days: "required",
    package_category: "required",
    ac_nonac: "required",
    customer_name: "required",
    mobile_no: "required",
    email: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  package_booking
    .findByPk(req.params.package_booking_id)
    .then((existpackage_booking) => {
      if (!existpackage_booking) {
        res.status(300).send({
          error: { message: "Package-Booking Detail not Found" },
        });
      } else {
        existpackage_booking
          .update({
            package_id: data.package_id,
            booking_handle_by: data.booking_handle_by,

            booking_date: data.booking_date,
            package_date: data.package_date,
            days: data.days,
            package_category: data.package_category,
            vehicles: data.vehicles,
            check_in_date: data.check_in_date,
            diparts_by: data.diparts_by,
            train_no: data.train_no,
            flight_no: data.flight_no,
            bus_no: data.bus_no,
            pick_up_date: data.pick_up_date,
            pick_up_time: data.pick_up_time,
            pick_up_station: data.pick_up_station,
            nights: data.nights,
            meal_plan: data.meal_plan,
            ac_nonac: data.ac_nonac,
            check_out_date: data.check_out_date,
            coach_no: data.coach_no,
            drop_date: data.drop_date,
            drop_time: data.drop_time,
            drop_station: data.drop_station,
            customer_name: data.customer_name,
            address: data.address,
            mobile_no: data.mobile_no,
            phone_no: data.phone_no,
            email: data.email,
            total_rooms: data.total_rooms,
            total_extra_bed: data.total_extra_bed,
            remarks: data.remarks,
            couple_seat: data.couple_seat,
            couple_seat_rate: data.couple_seat_rate,
            couple_seat_totalamount: data.couple_seat_totalamount,
            extraadult_seat: data.extraadult_seat,
            extraadult_seat_rate: data.extraadult_seat_rate,
            extraadult_seat_totalamount: data.extraadult_seat_totalamount,
            extrachild_seat: data.extrachild_seat,
            extrachild_seat_rate: data.extrachild_seat_rate,
            extrachild_seat_totalamount: data.extrachild_seat_totalamount,
            total_amount: data.total_amount,
            gst: data.gst,
            discount: data.discount,
            commission: data.commission,
            extra: data.extra,
            grand_total: data.grand_total,
            advance_amount: data.advance_amount,
            balance_amount: data.balance_amount,
          })
          .then(function (updatedpackage_booking) {
            if (updatedpackage_booking) {
              if (updatedpackage_booking) {
                res.send({
                  message:
                    "Package-Booking Detail has been updated successfully.",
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

// Delete package_booking
exports.delete = (req, res) => {
  package_booking
    .findByPk(req.params.package_booking_id)
    .then((package_bookings) => {
      if (!package_bookings) {
        res.status(300).send({
          error: { message: "Package-Booking Detail not Found" },
        });
      } else {
        package_bookings
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtourmanagement) {
            if (updatedtourmanagement) {
              res.send({
                message:
                  "Package-Booking Detail has been deleted successfully.",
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
exports.getPassengersByPackageId = async (req, res) => {
  const packageDetailsForPassenger = await package_details.findByPk(
    req.params.package_id,
    { attributes: ["package_name", "package_code"] }
  );

  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        customer_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  await package_booking
    .findAll({
      where: {
        is_deleted: 0,
        package_id: req.params.package_id,
        [Op.or]: whereOrStatement,
      },
      order: [["created_at", "DESC"]],
    })
    .then((package_bookingResult) => {
      if (!package_bookingResult) {
        return res
          .status(300)
          .send({ error: { message: "no passenger is available." } });
      }
      return res.send({
        data: package_bookingResult,
        package_details: packageDetailsForPassenger.dataValues,
      });
    });
};
