const config = require("../../config/config.js");
const db = require("../../models/index.js");
const sequelize = db.sequelize;

const Op = db.Op;
const User = db.user;
const seat_chart = db.seat_chart;
const booking_master = db.booking_master;
const booking_pricing = db.booking_pricing;
const tourPaymentData = db.tourPaymentData;
const clients_management = db.clients_management;
const clients_booking_data = db.clients_booking_data;
const hold_sheets = db.hold_sheets;
const booking_extra_child = db.booking_extra_child;
const tourManagement = db.tourManagement;
const tourdates = db.tourdates;
const pricingtype = db.pricingtype;
const lock_seats = db.lock_seats;

const moment = require("moment-timezone");

// activity logger
const activityLogger = require("./activitylogs.controller");

const { Validator } = require("node-input-validator");
const user = require("../../models/user.js");

// Get All seat_chart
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
        tour_number: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        booking_date_data: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_date_data: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        booking_person_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        booking_person_mno: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        booking_person_email: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        booking_person_address: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        seat_no: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        user_id: {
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

  var orderColumn = "booking_person_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "booking_person_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "booking_date_data";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "tour_date_data";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 13) {
      orderColumn = "booking_person_mno";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 14) {
      orderColumn = "booking_person_email";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 15) {
      orderColumn = "booking_person_address";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 16) {
      orderColumn = "tour_date_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 17) {
      orderColumn = "seat_no";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 18) {
      orderColumn = "user_id";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 19) {
      orderColumn = "total_amount";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 20) {
      orderColumn = "gst";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 21) {
      orderColumn = "discount";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 22) {
      orderColumn = "commission";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 23) {
      orderColumn = "extra";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 24) {
      orderColumn = "grand_total";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 25) {
      orderColumn = "advance_amount";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "balance_amount";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  seat_chart
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "id",
        "tour_date_id",
        "tour_number",
        "booking_date_data",
        "tour_date_data",
        "booking_person_name",
        "booking_person_mno",
        "booking_person_email",
        "booking_person_address",
        "seat_no",
        "user_id",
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
    .then(async (seat_chartdata) => {
      seat_chart
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: seat_chartdata,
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
  seat_chart
    .findAll({
      attributes: [
        "id",
        "tour_date_id",
        "tour_number",
        "booking_date_data",
        "tour_date_data",
        "booking_person_name",
        "booking_person_mno",
        "booking_person_email",
        "booking_person_address",
        "seat_no",
        "user_id",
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

// Get Single seat_chart Detail
exports.findDetail = async (req, res) => {
  try {
    const { id } = req.params; // seat_chart id

    // Step 1: Get seat chart
    const seatChart = await seat_chart.findByPk(id);

    if (!seatChart) {
      return res.status(404).send({
        error: { message: "Seat chart not found." },
      });
    }

    // Step 2: Split seat numbers from seat_chart (e.g. "37,38" → ["37","38"])
    const seatNos = seatChart.seat_no.split(",");

    // Step 3: Get only passengers with matching tour_date_id + seat_no
    const passengers = await booking_master.findAll({
      where: {
        tour_date_id: seatChart.tour_date_id,
        seat_chart_id: id,
        is_deleted: 0,
        [Op.or]: seatNos.map((seat) => ({
          seat_no: {
            [Op.like]: `%${seat.trim()}%`,
          },
        })),
      },
    });

    const extraChildren = await booking_extra_child.findAll({
      where: {
        seat_chart_id: id,
      },
    });

    const bookingPricing = await booking_pricing.findAll({
      where: { seat_chart_id: id },
      include: [
        {
          model: pricingtype,
          as: "pricingtypes",
          attributes: ["name"],
        },
      ],
    });

    // Step 4: Return combined result
    res.send({
      seat_chart: seatChart,
      passengers: passengers,
      extra_children: extraChildren,
      booking_pricing: bookingPricing,
    });
  } catch (err) {
    res.status(500).send({
      error: { message: err.message || "Something went wrong" },
    });
  }
};

// // Create seat_chart
// exports.create = async (req, res) => {
//   const data = req.body;

//   const v = new Validator(data, {
//     tour_number: "required",
//     tour_date_id: "required",
//     booking_date_data: "required",
//     tour_date_data: "required",
//     booking_person_name: "required",
//     seat_no: "required",
//     user_id: "required",
//   });
//   const matched = await v.check();
//   if (!matched) {
//     return res.status(300).send(v.errors);
//   }
//   try {
//     // Check if the seat already exists for the given tour_date_id
//     const existingSeat = await seat_chart.findOne({
//       where: { tour_date_id: data.tour_date_id, id: data.id, is_deleted: 0 },
//     });

//     if (existingSeat) {
//       const addedSeatChart = await seat_chart.update(
//         {
//           tour_number: data.tour_number,
//           tour_date_id: data.tour_date_id,
//           booking_date_data: data.booking_date_data,
//           tour_date_data: data.tour_date_data,
//           booking_person_name: data.booking_person_name,
//           booking_person_mno: data.booking_person_mno,
//           booking_person_email: data.booking_person_email,
//           booking_person_address: data.booking_person_address,
//           seat_no: data.seat_no,
//           user_id: data.user_id,
//           total_amount: data.total_amount,
//           gst: data.gst,
//           discount: data.discount,
//           commission: data.commission,
//           extra: data.extra,
//           grand_total: data.grand_total,
//           advance_amount: data.advance_amount,
//           balance_amount: data.balance_amount,
//         },
//         {
//           where: {
//             id: data.id,
//           },
//         }
//       );
//       if (addedSeatChart) {
//         res.send({ message: "Booking successfully." });
//       } else {
//         res.status(300).send({
//           error: { message: "Something went wrong, Please try again." },
//         });
//       }
//     } else {
//       // Create a new seat_chart record
//       const addedSeatChart = await seat_chart.create({
//         tour_number: data.tour_number,
//         tour_date_id: data.tour_date_id,
//         booking_date_data: data.booking_date_data,
//         tour_date_data: data.tour_date_data,
//         booking_person_name: data.booking_person_name,
//         booking_person_mno: data.booking_person_mno,
//         booking_person_email: data.booking_person_email,
//         booking_person_address: data.booking_person_address,
//         seat_no: data.seat_no,
//         user_id: data.user_id,
//         total_amount: data.total_amount,
//         gst: data.gst,
//         discount: data.discount,
//         commission: data.commission,
//         extra: data.extra,
//         grand_total: data.grand_total,
//         advance_amount: data.advance_amount,
//         balance_amount: data.balance_amount,
//       });
//       if (addedSeatChart) {
//         res.send({ message: "Booking successfully." });
//       } else {
//         res.status(300).send({
//           error: { message: "Something went wrong, Please try again." },
//         });
//       }
//     }
//   } catch (err) {
//     res.status(300).send({
//       error: { message: err.message || "Something went wrong" },
//     });
//   }
// };

const getNextReceiptNo = async (userId) => {
  const user = await User.findOne({
    where: { id: userId },
    attributes: ["receipt_key"],
  });

  if (!user || !user.receipt_key) {
    throw new Error("Receipt key not found for user");
  }

  const receiptKey = user.receipt_key;

  const lastSeatChart = await seat_chart.findOne({
    where: {
      user_id: userId,
      receipt_no: {
        [Op.like]: `${receiptKey}%`,
      },
      is_deleted: 0, // ✅ ignore deleted receipts
    },
    order: [["id", "DESC"]],
    attributes: ["receipt_no"],
  });

  if (!lastSeatChart || !lastSeatChart.receipt_no) {
    return `${receiptKey}001`;
  }

  const lastNumber = parseInt(
    lastSeatChart.receipt_no.replace(receiptKey, ""),
    10,
  );

  return `${receiptKey}${(lastNumber + 1).toString().padStart(3, "0")}`;
};

exports.create = async (req, res) => {
  const dataArray = Array.isArray(req.body) ? req.body : [req.body];

  const createdSeatChartIds = [];

  try {
    await Promise.all(
      dataArray.map(async (data) => {
        const v = new Validator(data, {
          tour_date_id: "required",
          seat_no: "required",
          // booking_person_name: "required",
          // booking_person_mno: "required",
          // booking_person_address: "required",
          // total_amount: "required",
          // gst: "required",
          // grand_total: "required",
          // balance_amount: "required",
          user_id: "required",
        });
        const matched = await v.check();
        if (!matched) {
          throw new Error(JSON.stringify(v.errors));
        }

        if (data.tour_date_id) {
          if (
            !data.tour_number ||
            !data.booking_date_data ||
            !data.tour_date_data
          ) {
            throw new Error(
              JSON.stringify({
                tour_number:
                  "The tour_number field is required when tour_date_id is present.",
                booking_date_data:
                  "The booking_date_data field is required when tour_date_id is present.",
                tour_date_data:
                  "The tour_date_data field is required when tour_date_id is present.",
              }),
            );
          }
        }

        if (
          Array.isArray(data.PassengerDetail) &&
          data.PassengerDetail.length > 0
        ) {
          for (let i = 0; i < data.PassengerDetail.length; i++) {
            const passenger = data.PassengerDetail[i];
            const passengerValidator = new Validator(passenger, {
              seat_no: "required",
              user_id: "required",
            });

            const passengerMatched = await passengerValidator.check();
            if (!passengerMatched) {
              throw new Error(
                JSON.stringify({
                  PassengerDetail: `Passenger detail validation failed at index ${i}: ${JSON.stringify(
                    passengerValidator.errors,
                  )}`,
                }),
              );
            }
          }
        }
        //  else {
        //   throw new Error(
        //     "PassengerDetail is required and must contain at least one entry.",
        //   );
        // }

        let seatChartId;

        if (data.tour_date_id && "tour_number" in data) {
          const existingSeat = await seat_chart.findOne({
            where: {
              tour_date_id: data.tour_date_id,
              id: data.id,
              is_deleted: 0,
            },
          });

          if (existingSeat) {
            seatChartId = data.id;
            await seat_chart.update(
              {
                tour_number: data.tour_number,
                booking_date_data: data.booking_date_data,
                tour_date_data: data.tour_date_data,
                booking_person_name: data.booking_person_name,
                booking_person_mno: data.booking_person_mno,
                booking_person_mno_2: data.booking_person_mno_2,
                booking_person_email: data.booking_person_email,
                booking_person_address: data.booking_person_address,
                boarding_place: data.boarding_place,
                boarding_date: data.boarding_date,
                boarding_time: data.boarding_time,
                total_room: data.total_room,
                total_extra_bed: data.total_extra_bed,
                seat_no: data.seat_no,
                user_id: data.user_id,
                agent_name: data.agent_name,
                remark: data.remark,

                total_amount: data.total_amount,
                gst: data.gst,
                gst_rate: data.gst_rate,
                discount: data.discount,
                commission: data.commission,
                extra: data.extra,
                grand_total: data.grand_total,
                balance_amount: data.balance_amount,
              },
              {
                where: { id: seatChartId },
              },
            );

            // 👉 Get Tour Name
            const tourData = await tourManagement.findByPk(data.tour_id);

            // 👉 Get Tour Date
            const tourDateData = await tourdates.findByPk(data.tour_date_id);

            const tourName = tourData?.tour_name || "Unknown Tour";
            const tourDate = tourDateData?.dates || "Unknown Date";
            const personName = data.booking_person_name || "Unknown Person";

            // 👉 Activity Log
            await activityLogger.recordLog(
              data.user_id,
              "Bus_Booking",
              "SEAT_ALLOCATION",
              `Booking updated: ${personName} booked a seat on ${tourDate} for ${tourName}`,
              req,
            );
          } else {
            const nextReceiptNo = await getNextReceiptNo(data.user_id);

            const newSeatChart = await seat_chart.create({
              tour_number: data.tour_number,
              tour_date_id: data.tour_date_id,
              booking_date_data: data.booking_date_data,
              tour_date_data: data.tour_date_data,
              booking_person_name: data.booking_person_name,
              booking_person_mno: data.booking_person_mno,
              booking_person_mno_2: data.booking_person_mno_2,
              booking_person_email: data.booking_person_email,
              booking_person_address: data.booking_person_address,
              boarding_place: data.boarding_place,
              boarding_date: data.boarding_date,
              boarding_time: data.boarding_time,
              total_room: data.total_room,
              total_extra_bed: data.total_extra_bed,
              seat_no: data.seat_no,
              user_id: data.user_id,
              total_amount: data.total_amount,
              gst: data.gst,
              gst_rate: data.gst_rate,
              discount: data.discount,
              commission: data.commission,
              extra: data.extra,
              grand_total: data.grand_total,
              advance_amount: data.advance_amount,
              balance_amount: data.balance_amount,
              receipt_no: nextReceiptNo,
              agent_name: data.agent_name,
              remark: data.remark,
            });

            seatChartId = newSeatChart.id;

            // activity logger
            // 👉 Get Tour Name
            const tourData = await tourManagement.findByPk(data.tour_id);

            // 👉 Get Tour Date
            const tourDateData = await tourdates.findByPk(data.tour_date_id);

            const tourName = tourData?.tour_name || "Unknown Tour";
            const tourDate = tourDateData?.dates || "Unknown Date";
            const personName = data.booking_person_name || "Unknown Person";

            // 👉 Activity Log
            await activityLogger.recordLog(
              data.user_id,
              "Bus_Booking",
              "SEAT_ALLOCATION",
              `Booking created: ${personName} booked a seat on ${tourDate} for ${tourName}`,
              req,
            );

            if (newSeatChart.advance_amount > 0) {
              const now = new Date();

              const formattedDate = now.toISOString().split("T")[0];

              const formattedTime = now.toTimeString().split(" ")[0];

              await tourPaymentData.create({
                date: formattedDate,
                time: formattedTime,
                // receipt_no: nextReceiptNo,
                booking_data_id: newSeatChart.id,
                payment_mode: data.payment_mode,
                payment_amount: newSeatChart.advance_amount,
              });
            }

            let client = await clients_management.findOne({
              where: { mobile_no: data.booking_person_mno },
            });
            if (data.booking_person_name) {
              if (!client) {
                // If client does not exist, create new client entry
                client = await clients_management.create({
                  name: data.booking_person_name,
                  mobile_no: data.booking_person_mno,
                  email: data.booking_person_email,
                  address: data.booking_person_address,
                });
              }

              // Insert data into clients_booking_data
              await clients_booking_data.create({
                client_id: client.id, // Link with client ID
                booking_date: data.booking_date_data,
                tour_id: data.tour_id,
              });
            }
          }
        }

        for (let i = 0; i < data.PassengerDetail.length; i++) {
          const passenger = data.PassengerDetail[i];

          const seatResult = await booking_master.findOne({
            where: {
              tour_date_id: passenger.tour_date_id,
              seat_no: passenger.seat_no,
              is_deleted: 0,
            },
          });

          if (seatResult) {
            await booking_master.update(
              {
                tour_date_id: passenger.tour_date_id,
                seat_no: passenger.seat_no,
                Passenger_name: passenger.Passenger_name,
                gender: passenger.gender,
                age: passenger.age,
                user_id: passenger.user_id,
                seat_chart_id: seatChartId,
              },
              { where: { id: seatResult.id } },
            );
          } else {
            await booking_master.create({
              tour_date_id: passenger.tour_date_id,
              seat_no: passenger.seat_no,
              Passenger_name: passenger.Passenger_name,
              gender: passenger.gender,
              age: passenger.age,
              user_id: passenger.user_id,
              seat_chart_id: seatChartId,
            });
          }
        }

        if (Array.isArray(data.booking_pricing_details)) {
          // delete old details if any
          await booking_pricing.destroy({
            where: { seat_chart_id: seatChartId },
          });

          // insert new details
          for (let i = 0; i < data.booking_pricing_details.length; i++) {
            const pricing = data.booking_pricing_details[i];
            await booking_pricing.create({
              seat_chart_id: seatChartId,
              pricing_type_id: pricing.pricing_type_id,
              name: pricing.name,
              quantity: pricing.quantity,
              price: pricing.price,
              total: pricing.total,
            });
          }
        }

        // Handle booking_extra_child
        // Handle booking_extra_child
        const requestChildIds = [];

        if (Array.isArray(data.booking_extra_child)) {
          for (let i = 0; i < data.booking_extra_child.length; i++) {
            const child = data.booking_extra_child[i];

            // Validate extra child data
            const childValidator = new Validator(child, {
              child_name: "required",
              gender: "required",
              age: "required",
            });

            const childMatched = await childValidator.check();
            if (!childMatched) {
              throw new Error(
                JSON.stringify({
                  booking_extra_child: `Extra child validation failed at index ${i}: ${JSON.stringify(
                    childValidator.errors,
                  )}`,
                }),
              );
            }

            // If child has id, track it
            if (child.id) requestChildIds.push(child.id);

            // Upsert child
            if (child.id) {
              await booking_extra_child.update(
                {
                  child_name: child.child_name,
                  gender: child.gender,
                  age: child.age,
                  user_id: child.user_id,
                },
                { where: { id: child.id } },
              );
            } else {
              const newChild = await booking_extra_child.create({
                seat_chart_id: seatChartId,
                child_name: child.child_name,
                gender: child.gender,
                age: child.age,
                user_id: child.user_id,
              });
              requestChildIds.push(newChild.id);
            }
          }

          // Delete any extra children in DB not present in request
          await booking_extra_child.destroy({
            where: {
              seat_chart_id: seatChartId,
              id: { [Op.notIn]: requestChildIds },
            },
          });
        } else {
          // If booking_extra_child not provided in request → delete all for this seat_chart
          await booking_extra_child.destroy({
            where: { seat_chart_id: seatChartId },
          });
        }

        createdSeatChartIds.push(seatChartId);
      }),
    );

    // await activityLogger.recordLog(
    //   req.body.user
    //     ? req.body.user.id
    //     : dataArray[0]
    //       ? dataArray[0].user_id
    //       : "System",
    //   "Bus_Booking",
    //   "CREATE",
    //   `New bus booking created for ${dataArray.length} seats. Persons: ${dataArray.map((d) => d.booking_person_name).join(", ")}`,
    //   req,
    // );

    res.send({
      message: "Booking successfully.",
      seat_chart_ids: createdSeatChartIds,
    });
  } catch (err) {
    res.status(300).send({
      error: { message: err.message || "Something went wrong" },
    });
  }
};

// Get Single seat_chart
exports.findOne = (req, res) => {
  seat_chart
    .findByPk(req.params.id)
    .then((seat_chartResult) => {
      if (seat_chartResult) {
        res.send(seat_chartResult);
      } else {
        res.status(300).send({
          error: { message: "Seat-Chart not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update seat_chart
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    tour_number: "required",
    tour_date_id: "required",
    booking_date_data: "required",
    tour_date_data: "required",
    // booking_person_name: "required",
    seat_no: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  seat_chart
    .findByPk(req.params.id)
    .then((existseat_chart) => {
      if (!existseat_chart) {
        res.status(300).send({
          error: { message: "Seat-Chart not Found" },
        });
      } else {
        existseat_chart
          .update({
            tour_number: data.tour_number,
            tour_date_id: data.tour_date_id,
            booking_date_data: data.booking_date_data,
            tour_date_data: data.tour_date_data,
            booking_person_name: data.booking_person_name,
            booking_person_mno: data.booking_person_mno,
            booking_person_email: data.booking_person_email,
            booking_person_address: data.booking_person_address,
            seat_no: data.seat_no,
            user_id: data.user_id,
            total_amount: data.total_amount,
            gst: data.gst,
            discount: data.discount,
            commission: data.commission,
            extra: data.extra,
            grand_total: data.grand_total,
            advance_amount: data.advance_amount,
            balance_amount: data.balance_amount,
          })
          .then(async function (updatedseat_chart) {
            if (updatedseat_chart) {
              if (updatedseat_chart) {
                await activityLogger.recordLog(
                  req.body.user ? req.body.user.id : data.user_id,
                  "Bus_Booking",
                  "UPDATE",
                  `Bus booking updated for ID: ${req.params.id}. New Balance: ${data.balance_amount}`,
                  req,
                );
                res.send({
                  message: "Seat-Chart has been updated successfully.",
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

// Delete seat_chart
exports.delete = (req, res) => {
  seat_chart
    .findByPk(req.params.id)
    .then(async (seatChartData) => {
      if (!seatChartData) {
        return res.status(300).send({
          error: { message: "Seat-Chart not Found" },
        });
      }

      // 👉 Get required data before delete
      const tourId = seatChartData.tour_id;
      const tourDateId = seatChartData.tour_date_id;
      const seatNo = seatChartData.seat_no;
      const personName = seatChartData.booking_person_name;

      // 👉 Get Tour Name
      const tourData = await tourManagement.findByPk(tourId);

      // 👉 Get Tour Date
      const tourDateData = await tourdates.findByPk(tourDateId);

      const tourName = tourData?.tour_name || "Unknown Tour";
      const tourDate = tourDateData?.dates || "Unknown Date";

      seatChartData
        .update({
          is_deleted: 1,
        })
        .then(async function (updatedSeatChart) {
          if (updatedSeatChart) {
            await activityLogger.recordLog(
              null,
              "Bus_Booking",
              "DELETE",
              `Booking deleted: Seat ${seatNo} for ${personName} on ${tourDate} in ${tourName}`,
              req,
            );

            res.send({
              message: `Booking deleted successfully: Seat ${seatNo} for ${personName} on ${tourDate} in ${tourName}`,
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
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};
// get passenger list by tour Id
exports.tour_details = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        booking_person_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  seat_chart
    .findAll({
      where: {
        tour_date_id: req.params.tour_date_id,
        [Op.or]: whereOrStatement,
      },
      order: [["created_at", "DESC"]],
    })
    .then((passenger) => {
      if (passenger) {
        res.send(passenger);
      } else {
        res.status(300).send({
          error: { message: "Passengers not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

exports.getHoldSeats = async (req, res) => {
  const { tour_date_id } = req.params;

  if (!tour_date_id) {
    return res.status(400).send({
      error: { message: "tour_date_id is required" },
    });
  }

  try {
    // ✅ IST time
    const nowIST = moment().tz("Asia/Kolkata").format("YYYY-MM-DD HH:mm:ss");

    // ✅ Auto release expired seats
    await sequelize.query(
      `
      DELETE FROM hold_sheets
      WHERE tour_date_id = :tour_date_id
      AND DATE_ADD(created_at, INTERVAL hours HOUR) <= :nowIST
      `,
      {
        replacements: { tour_date_id, nowIST },
      },
    );

    // ✅ Fetch fresh data
    const heldSeats = await hold_sheets.findAll({
      where: { tour_date_id },
      attributes: [
        "seat_no",
        "user_id",
        "tour_date_id",
        "remark",
        "hours",
        "created_at",
      ],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["first_name", "last_name"],
        },
      ],
    });

    res.send({
      success: true,
      data: heldSeats,
      current_time_ist: nowIST,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send({
      error: {
        message: err.message || "Something went wrong",
      },
    });
  }
};

exports.holdsheet = async (req, res) => {
  const data = req.body;

  const v = new Validator(data, {
    seat_no: "required",
    tour_date_id: "required",
    user_id: "required",
  });

  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }

  try {
    // 👉 Get Tour Date + Tour ID
    const tourDateData = await tourdates.findByPk(data.tour_date_id);

    const tourDate = tourDateData?.dates || "Unknown Date";

    // 👉 Get Tour Name
    let tourName = "Unknown Tour";

    if (tourDateData && tourDateData.tour_id) {
      const tourData = await tourManagement.findByPk(tourDateData.tour_id);
      tourName = tourData?.tour_name || "Unknown Tour";
    }

    // 👉 Create Hold Entry
    const addedData = await hold_sheets.create({
      seat_no: data.seat_no,
      tour_date_id: data.tour_date_id,
      user_id: data.user_id,
      remark: data.remark,
      hours: data.hours,
    });

    if (addedData) {
      // 👉 Activity Log (UPDATED)
      await activityLogger.recordLog(
        data.user_id || "System",
        "Bus_Booking",
        "HOLD_SEAT",
        `Seat ${data.seat_no} is on hold for ${tourName} on ${tourDate}. Remark: ${
          data.remark || "N/A"
        }`,
        req,
      );

      res.send({
        message: `Seat ${data.seat_no} has been put on hold for ${tourName} on ${tourDate}`,
      });
    } else {
      res.status(300).send({
        error: {
          message: "Something went wrong, Please try again.",
        },
      });
    }
  } catch (err) {
    res.status(300).send({
      error: { message: err.message || "Something went wrong" },
    });
  }
};
exports.releasesheet = async (req, res) => {
  const data = req.body;

  const v = new Validator(data, {
    seat_no: "required",
    tour_date_id: "required",
    user_id: "required",
  });

  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }

  try {
    // 👉 Get Tour Date + Tour ID
    const tourDateData = await tourdates.findByPk(data.tour_date_id);

    const tourDate = tourDateData?.dates || "Unknown Date";

    // 👉 Get Tour Name
    let tourName = "Unknown Tour";

    if (tourDateData && tourDateData.tour_id) {
      const tourData = await tourManagement.findByPk(tourDateData.tour_id);
      tourName = tourData?.tour_name || "Unknown Tour";
    }

    let whereCondition = {
      seat_no: data.seat_no,
      tour_date_id: data.tour_date_id,
    };

    // 👉 If NOT admin → restrict by user_id
    if (data.user_id != 1) {
      whereCondition.user_id = data.user_id;
    }

    // 👉 Delete hold record
    const deleted = await hold_sheets.destroy({
      where: whereCondition,
    });

    if (deleted) {
      // 👉 Activity Log (UPDATED)
      await activityLogger.recordLog(
        data.user_id || "System",
        "Bus_Booking",
        "RELEASE_SEAT",
        `Seat ${data.seat_no} has been released for ${tourName} on ${tourDate}`,
        req,
      );

      res.send({
        message: `Seat ${data.seat_no} has been released successfully for ${tourName} on ${tourDate}`,
      });
    } else {
      res.status(500).send({
        error: {
          message: "You cannot release this seat because you did not hold it.",
        },
      });
    }
  } catch (err) {
    res.status(500).send({
      error: {
        message: err.message || "Something went wrong while releasing seat.",
      },
    });
  }
};

// exports.AllTourBookingReceipts = async (req, res) => {
//   try {
//     const userId = req.params.user_id;

//     const receipts = await db.tourPaymentData.findAll({
//       where: {
//         is_deleted: 0,
//       },
//       include: [
//         {
//           model: db.seat_chart,
//           as: "bookingData",
//           required: true, // IMPORTANT: only that user's data
//           where: {
//             // user_id: userId,
//             is_deleted: 0,
//           },
//           include: [
//             {
//               model: db.tourdates,
//               as: "tourDate",
//               attributes: ["id", "tour_id", "dates"],
//               include: [
//                 {
//                   model: db.tourManagement,
//                   as: "tourMaster",
//                   attributes: ["tour_id", "tour_name"],
//                 },
//               ],
//             },
//           ],
//         },
//       ],
//       order: [["created_at", "DESC"]],
//     });

//     if (!receipts || receipts.length === 0) {
//       return res.status(404).send({
//         error: { message: "No receipts found for this user" },
//       });
//     }

//     res.status(200).json(receipts);
//   } catch (err) {
//     res.status(500).send({
//       error: { message: err.message || "Something went wrong" },
//     });
//   }
// };
exports.AllTourBookings = async (req, res) => {
  try {
    const userId = req.params.user_id;

    const bookings = await db.seat_chart.findAll({
      where: {
        // user_id: userId, // User specific booking
        is_deleted: 0,
      },
      include: [
        {
          model: db.tourdates,
          as: "tourDate",
          attributes: ["id", "tour_id", "dates"],
          include: [
            {
              model: db.tourManagement,
              as: "tourMaster",
              attributes: ["tour_id", "tour_name"],
            },
          ],
        },
        {
          model: db.tourPaymentData,
          as: "payments",
          required: false,
          where: {
            is_deleted: 0,
          },
        },
      ],
      order: [["created_at", "DESC"]],
    });

    if (!bookings || bookings.length === 0) {
      return res.status(404).send({
        error: { message: "No bookings found for this user" },
      });
    }

    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).send({
      error: { message: err.message || "Something went wrong" },
    });
  }
};

exports.getTourFullDetails = async (req, res) => {
  try {
    const { tour_date_id } = req.params;

    if (!tour_date_id) {
      return res.status(400).send({
        error: { message: "tour_date_id is required" },
      });
    }

    // Step 1: Get tour date + tour details
    const tourDateData = await tourdates.findOne({
      where: { id: tour_date_id },
      include: [
        {
          model: tourManagement,
          as: "tourMaster",
        },
      ],
    });

    if (!tourDateData) {
      return res.status(404).send({
        error: { message: "Tour date not found" },
      });
    }

    // Step 2: Get seat chart data for this tour_date_id
    const seatCharts = await seat_chart.findAll({
      where: {
        tour_date_id: tour_date_id,
        is_deleted: 0,
      },
      include: [
        {
          model: booking_master,
          as: "passengers",
          required: false,
        },
        {
          model: booking_pricing,
          as: "booking_pricing",
          required: false,
        },
        {
          model: booking_extra_child,
          as: "extraChildren",
          required: false,
        },
      ],
      order: [["id", "DESC"]],
    });

    // Step 3: Final response
    res.send({
      tour_details: tourDateData.tourMaster,
      tour_date_details: tourDateData,
      seat_chart_details: seatCharts,
    });
  } catch (err) {
    res.status(500).send({
      error: { message: err.message || "Something went wrong" },
    });
  }
};
exports.lockSeat = async (req, res) => {
  try {
    const { seat_no, tour_date_id, user_id } = req.body;

    const now = new Date();
    const expiryTime = new Date(now.getTime() + 10 * 60 * 1000);

    // Step 1: check existing lock
    const existingLock = await lock_seats.findOne({
      where: {
        seat_no,
        tour_date_id,
      },
    });

    // Step 2: if lock exists
    if (existingLock) {
      // check expired or not
      if (new Date(existingLock.expires_at) > now) {
        // still active lock
        if (existingLock.user_id !== user_id) {
          return res.json({
            status: "failed",
            message: "Seat already locked by another user",
          });
        } else {
          // same user → update expiry
          await existingLock.update({
            locked_at: now,
            expires_at: expiryTime,
          });

          return res.json({
            status: "updated",
            message: "Lock refreshed",
          });
        }
      } else {
        // expired → overwrite
        await existingLock.update({
          user_id,
          locked_at: now,
          expires_at: expiryTime,
        });

        return res.json({
          status: "locked",
          message: "Seat locked (expired override)",
        });
      }
    }

    // Step 3: create new lock
    await lock_seats.create({
      seat_no,
      tour_date_id,
      user_id,
      locked_at: now,
      expires_at: expiryTime,
    });

    return res.json({
      status: "locked",
      message: "Seat locked successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Something went wrong",
    });
  }
};

exports.unlockSeat = async (req, res) => {
  try {
    const { seat_no, tour_date_id, user_id } = req.body;

    await lock_seats.destroy({
      where: {
        seat_no,
        tour_date_id,
        user_id, // only owner can unlock
      },
    });

    return res.json({
      status: "success",
      message: "Seat unlocked",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error unlocking seat",
    });
  }
};

exports.getLockedSeats = async (req, res) => {
  try {
    const tour_date_id = req.params.id;
    const now = new Date();

    const locks = await lock_seats.findAll({
      where: {
        tour_date_id,
        expires_at: {
          [Op.gt]: now,
        },
      },
    });

    return res.json({
      data: locks,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching locks",
    });
  }
};

exports.cleanExpiredLocks = async () => {
  const now = new Date();

  await lock_seats.destroy({
    where: {
      expires_at: {
        [Op.lt]: now,
      },
    },
  });
};
