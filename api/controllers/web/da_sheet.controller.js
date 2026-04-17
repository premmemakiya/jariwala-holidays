const config = require("../../config/config.js");
const db = require("../../models/index.js");
const Op = db.Op;
const da_sheet = db.da_sheet;
const branchManagement = db.branchManagement;
const { Validator } = require("node-input-validator");

// Get All da_sheet
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        date: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        transaction_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        amount: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        branch: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        remark: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "sheet_id";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "date";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "transaction_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "amount";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "branch";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "remark";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  da_sheet
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "sheet_id",
        "date",
        "transaction_type",
        "amount",
        "branch",
        "remark",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (daSheet) => {
      da_sheet
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: daSheet,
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
  da_sheet
    .findAll({
      attributes: [
        "sheet_id",
        "date",
        "transaction_type",
        "amount",
        "branch",
        "remark",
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

// Get Single da_sheet Detail
exports.findDetail = (req, res) => {
  da_sheet
    .findByPk(req.params.sheet_id)
    .then(async (daSheetResult) => {
      if (daSheetResult) {
        res.send(daSheetResult);
      } else {
        res.status(300).send({
          error: { message: "DA Sheet not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create da_sheet
exports.create = async (req, res) => {
  const data = req.body;
  da_sheet
    .findOne({
      where: {
        transaction_type: data.transaction_type,
        is_deleted: 0,
      },
    })
    .then(async (nameResult) => {
      if (nameResult) {
        res.status(300).send({
          error: { message: "Transaction type already in use!" },
        });
      } else {
        da_sheet
          .create({
            date: data.date,
            transaction_type: data.transaction_type,
            amount: data.amount,
            branch: data.branch,
            remark: data.remark,
          })
          .then(function (addeddaSheet) {
            if (addeddaSheet) {
              res.send({
                message: "DA Sheet has been added successfully.",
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

// Get Single da_sheet
exports.findOne = (req, res) => {
  da_sheet
    .findByPk(req.params.sheet_id)
    .then((daSheetResult) => {
      if (daSheetResult) {
        res.send(daSheetResult);
      } else {
        res.status(300).send({
          error: { message: "DA Sheet not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update da_sheet
exports.update = async (req, res) => {
  const data = req.body;
  da_sheet
    .findByPk(req.params.sheet_id)
    .then((existdaSheet) => {
      if (!existdaSheet) {
        res.status(300).send({
          error: { message: "DA Sheet not Found" },
        });
      } else {
        existdaSheet
          .update({
            date: data.date,
            transaction_type: data.transaction_type,
            amount: data.amount,
            branch: data.branch,
            remark: data.remark,
          })
          .then(function (updateddaSheet) {
            if (updateddaSheet) {
              if (updateddaSheet) {
                res.send({
                  message: "DA Sheet has been updated successfully.",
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

// Delete da_sheet
exports.delete = (req, res) => {
  da_sheet
    .findByPk(req.params.sheet_id)
    .then((da_sheet) => {
      if (!da_sheet) {
        res.status(300).send({
          error: { message: "DA Sheet not Found" },
        });
      } else {
        da_sheet
          .update({
            is_deleted: 1,
          })
          .then(function (updateddaSheet) {
            if (updateddaSheet) {
              res.send({
                message: "DA Sheet has been deleted successfully.",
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
    const existingDaSheet = await da_sheet.findByPk(data.sheet_id);

    if (existingDaSheet) {
      // If the record with the given ID exists, update it
      await existingDaSheet.update({
        date: data.date,
        transaction_type: data.transaction_type,
        amount: data.amount,
        branch: data.branch,
        remark: data.remark,
      });

      return res.json({
        message: "DA Sheet has been updated successfully.",
      });
    } else {
      // If the record with the given ID does not exist, create a new one
      await da_sheet.create({
        date: data.date,
        transaction_type: data.transaction_type,
        amount: data.amount,
        branch: data.branch,
        remark: data.remark,
      });

      return res.json({
        message: "DA Sheet has been added successfully.",
      });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: { message: "Something went wrong. Please try again." },
    });
  }
};

exports.search = async (req, res) => {
  try {
    const { branch, startDate, endDate } = req.body;

    // Base condition
    const whereClause = {
      is_deleted: 0,
    };

    if (branch && branch !== "All") {
      whereClause.branch = branch;
    }

    if (startDate && endDate) {
      whereClause.date = {
        [Op.between]: [startDate, endDate],
      };
    } else if (startDate) {
      whereClause.date = {
        [Op.gte]: startDate,
      };
    } else if (endDate) {
      whereClause.date = {
        [Op.lte]: endDate,
      };
    }

    const daSheetData = await da_sheet.findAll({
      where: whereClause,
      attributes: [
        "sheet_id",
        "date",
        "transaction_type",
        "amount",
        "branch",
        "remark",
      ],
      order: [["date", "ASC"]], // optional: sorted by date
    });

    if (daSheetData.length > 0) {
      res.send({
        data: daSheetData,
        message: "Records found.",
      });
    } else {
      res.status(300).send({
        error: { message: "No records found for this criteria." },
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({
      error: { message: "Something went wrong. Please try again." },
    });
  }
};

//fetch branch name
exports.fetchBranchName = async (req, res) => {
  try {
    const loggedUserId = req.params.user_id;

    // Find the branch management entry associated with the logged user's ID
    const branchData = await branchManagement.findOne({
      where: { user_id: loggedUserId },
      attributes: { exclude: ["createdAt", "updatedAt"] },
      // attributes: ["branch_name"],
    });

    if (branchData) {
      return res.status(200).json({ branchData });
    } else {
      return res.status(404).json({
        error: { message: "Branch data not found for the logged user." },
      });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ error: { message: error.message || "Something went wrong." } });
  }
};
