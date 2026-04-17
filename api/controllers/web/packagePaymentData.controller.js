const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const packagePaymentData = db.packagePaymentData;
const package_booking = db.package_booking;

const { Sequelize } = require("sequelize");
const { Validator } = require("node-input-validator");

exports.findAll = (req, res) => {
  packagePaymentData
    .findAll({
      where: {
        is_deleted: 0,
        booking_data_id: req.params.booking_data_id,
      },
    })
    .then(async (paymentData) => {
      res.send({
        data: paymentData,
      });
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Get Single packagePaymentData Detail
exports.findDetail = (req, res) => {
  packagePaymentData
    .findByPk(req.params.package_booking_id)
    .then(async (Result) => {
      if (Result) {
        res.send(Result);
      } else {
        res.status(300).send({
          error: { message: " Result not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Delete packagePaymentData
exports.delete = (req, res) => {
  packagePaymentData
    .findByPk(req.params.package_booking_id)
    .then((packagePaymentData) => {
      if (!packagePaymentData) {
        res.status(300).send({
          error: { message: "Data not Found" },
        });
      } else {
        packagePaymentData
          .update({
            is_deleted: 1,
          })
          .then(function (updatedpackagePaymentData) {
            if (updatedpackagePaymentData) {
              res.send({
                message: "Data has been deleted successfully.",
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
// // create update merge API condition ----------

exports.createUpdate = async (req, res) => {
  const data = req.body;

  try {
    const PackageBookingData = await package_booking.findOne({
      where: { package_booking_id: data.booking_data_id },
    });

    if (!PackageBookingData) {
      return res.status(404).json({
        error: { message: "Seat chart data not found." },
      });
    }

    const currentAdvanceAmount = Number(PackageBookingData.advance_amount);
    const paymentAmount = Number(data.payment_amount);

    const newAdvanceAmount = currentAdvanceAmount + paymentAmount;
    const newBalanceAmount = PackageBookingData.balance_amount - paymentAmount;

    await PackageBookingData.update({
      advance_amount: newAdvanceAmount,
      balance_amount: newBalanceAmount,
    });

    const lastBooking = await packagePaymentData.findOne({
      order: [["created_at", "DESC"]],
      attributes: ["receipt_no"],
    });

    let nextReceiptNo = "JWT-PKG001";

    if (lastBooking && lastBooking.receipt_no) {
      const lastReceiptNo = lastBooking.receipt_no;
      const lastReceiptNumber = parseInt(lastReceiptNo.split("-PKG")[1], 10);
      const incrementedNumber = (lastReceiptNumber + 1)
        .toString()
        .padStart(3, "0");
      nextReceiptNo = `JWT-PKG${incrementedNumber}`;
    }

    await packagePaymentData.create({
      receipt_no: nextReceiptNo,
      date: data.date,
      time: data.time,
      booking_data_id: data.booking_data_id,
      payment_amount: data.payment_amount,
      payment_mode: data.payment_mode,
    });

    return res.json({
      message: "Data has been added successfully.",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: { message: "Something went wrong. Please try again." },
    });
  }
};
