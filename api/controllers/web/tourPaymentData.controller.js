const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const tourPaymentData = db.tourPaymentData;
const seat_chart = db.seat_chart;
const User = db.user;

const { Sequelize } = require("sequelize");
const { Validator } = require("node-input-validator");

// activity logger
const activityLogger = require("./activitylogs.controller");

exports.findAll = (req, res) => {
  tourPaymentData
    .findAll({
      where: {
        is_deleted: 0,
        booking_data_id: req.params.booking_data_id,
      },
    })
    .then(async (tourpaymentData) => {
      res.send({
        data: tourpaymentData,
      });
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

// Get Single tourPaymentData Detail
exports.findDetail = (req, res) => {
  tourPaymentData
    .findByPk(req.params.id)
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

// Delete tourPaymentData
exports.delete = (req, res) => {
  tourPaymentData
    .findByPk(req.params.id)
    .then((tourPaymentData) => {
      if (!tourPaymentData) {
        res.status(300).send({
          error: { message: "Data not Found" },
        });
      } else {
        tourPaymentData
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtourPaymentData) {
            if (updatedtourPaymentData) {
              activityLogger.recordLog(
                req.body.user ? req.body.user.id : "System",
                "Tour_Payment",
                "DELETE",
                `Payment record deleted for ID: ${req.params.id}`,
                req,
              );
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

const getNextReceiptNo = async (bookingDataId) => {
  // 1. Seat chart mathi user_id lavu
  const seatChart = await seat_chart.findOne({
    where: { id: bookingDataId },
    attributes: ["user_id"],
  });

  if (!seatChart || !seatChart.user_id) {
    throw new Error("User not found for this booking");
  }

  const userId = seatChart.user_id;

  // 2. User mathi receipt_key lavu
  const user = await User.findOne({
    where: { id: userId },
    attributes: ["receipt_key"],
  });

  if (!user || !user.receipt_key) {
    throw new Error("Receipt key not found for user");
  }

  const receiptKey = user.receipt_key; // ex: JWT

  // 3. Aa user mate last receipt find karo
  const lastReceipt = await tourPaymentData.findOne({
    where: {
      receipt_no: {
        [Op.like]: `${receiptKey}%`,
      },
    },
    order: [["id", "DESC"]],
    attributes: ["receipt_no"],
  });

  // 4. First receipt
  if (!lastReceipt || !lastReceipt.receipt_no) {
    return `${receiptKey}001`;
  }

  // 5. Number extract & increment
  const lastNumber = parseInt(
    lastReceipt.receipt_no.replace(receiptKey, ""),
    10,
  );

  return `${receiptKey}${(lastNumber + 1).toString().padStart(3, "0")}`;
};

exports.createUpdate = async (req, res) => {
  const data = req.body;

  try {
    const seatChartData = await seat_chart.findOne({
      where: { id: data.booking_data_id },
    });

    if (!seatChartData) {
      return res.status(404).json({
        error: { message: "Seat chart data not found." },
      });
    }

    const currentAdvanceAmount = Number(seatChartData.advance_amount);
    const paymentAmount = Number(data.payment_amount);

    const newAdvanceAmount = currentAdvanceAmount + paymentAmount;
    const newBalanceAmount = seatChartData.balance_amount - paymentAmount;

    await seatChartData.update({
      advance_amount: newAdvanceAmount,
      balance_amount: newBalanceAmount,
    });

    const nextReceiptNo = await getNextReceiptNo(data.booking_data_id);

    await tourPaymentData.create({
      // receipt_no: nextReceiptNo,
      date: data.date,
      time: data.time,
      booking_data_id: data.booking_data_id,
      payment_amount: data.payment_amount,
      payment_mode: data.payment_mode,
    });

    const seatData = await seat_chart.findOne({
      where: { id: data.booking_data_id },
      attributes: ["receipt_no"],
    });

    activityLogger.recordLog(
      data.user_id,
      "Tour_Payment",
      "CREATE",
      `Payment of ${data.payment_amount} recorded. Receipt No: ${seatData.receipt_no}. Mode: ${data.payment_mode}`,
      req,
    );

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
