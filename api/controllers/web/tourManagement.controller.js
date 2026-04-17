const config = require("../../config/config.js");
const db = require("../../models");
const Op = db.Op;
const tourManagement = db.tourManagement;
const { Validator } = require("node-input-validator");
const multipart = require("connect-multiparty");
const multipartMiddleware = multipart({ uploadDir: "uploads" });

const activityLogger = require("./activitylogs.controller");

// Get All tourmanagement
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        tour_number: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_days: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        file_number: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        tour_instruction: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        status: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        page_title: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        meta_keyword: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        meta_description: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        image_gujrati: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        image_english: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "tour_number";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "tour_number";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "tour_number";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "tour_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "tour_days";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "file_number";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "tour_instruction";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "status";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "page_title";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "meta_keyword";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "meta_description";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "image_gujrati";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "image_english";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  tourManagement
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "tour_id",
        "tour_number",
        "tour_name",
        "tour_days",
        "file_number",
        "tour_instruction",
        "status",
        "page_title",
        "meta_keyword",
        "meta_description",
        "image_gujrati",
        "image_english",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (tourmanagement) => {
      tourManagement
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: tourmanagement,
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
  tourManagement
    .findAll({
      attributes: [
        "tour_id",
        "tour_number",
        "tour_name",
        "tour_days",
        "file_number",
        "tour_instruction",
        "status",
        "page_title",
        "meta_keyword",
        "meta_description",
        "image_gujrati",
        "image_english",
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

// Get Single tourmanagement Detail
exports.findDetail = (req, res) => {
  tourManagement
    .findByPk(req.params.tour_id)
    .then(async (tourmanagementResult) => {
      if (tourmanagementResult) {
        res.send(tourmanagementResult);
      } else {
        res.status(300).send({
          error: { message: "Tour Management not found." },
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
  multipartMiddleware(req, res, async (err) => {
    if (err) {
      console.error("Image upload error:", err);
      return res.status(300).send({
        error: { message: "Image upload failed!" },
      });
    }
    const data = req.body;
    data.image_gujrati = req.files.image_gujrati
      ? req.files.image_gujrati.path
      : null;
    data.image_english = req.files.image_english
      ? req.files.image_english.path
      : null;
    const v = new Validator(data, {
      tour_number: "required",
      tour_name: "required",
    });
    const matched = await v.check();
    if (!matched) {
      return res.status(300).send(v.errors);
    }
    tourManagement
      .findOne({
        where: {
          tour_number: data.tour_number,
          is_deleted: 0,
        },
      })
      .then(async (nameResult) => {
        if (nameResult) {
          res.status(300).send({
            error: { message: "Tour Number already in use!" },
          });
        } else {
          tourManagement
            .create({
              tour_number: data.tour_number,
              tour_name: data.tour_name,
              tour_days: data.tour_days,
              file_number: data.file_number,
              tour_instruction: data.tour_instruction,
              status: data.status,
              page_title: data.page_title,
              meta_keyword: data.meta_keyword,
              meta_description: data.meta_description,
              image_gujrati: data.image_gujrati,
              image_english: data.image_english,
            })
            .then(async function (addedtourmanagement) {
              if (addedtourmanagement) {
                await activityLogger.recordLog(
                  null,
                  "Tour_Management",
                  "CREATE",
                  `New tour created: ${data.tour_name} (Tour No: ${data.tour_number})`,
                  req,
                );
                res.send({
                  message: "Tour has been added successfully",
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
      });
  });
};

// Get Single tourmanagement
exports.findOne = (req, res) => {
  tourManagement
    .findByPk(req.params.tour_id)
    .then((tourmanagementResult) => {
      if (tourmanagementResult) {
        res.send(tourmanagementResult);
      } else {
        res.status(300).send({
          error: { message: "Tour number  not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update tourmanagement// Update tourmanagement
exports.update = async (req, res) => {
  multipartMiddleware(req, res, async (err) => {
    if (err) {
      console.error("Image upload error:", err);
      return res.status(300).send({
        error: { message: "Image upload failed!" },
      });
    }
    const data = req.body;
    data.image_gujrati = req.files.image_gujrati
      ? req.files.image_gujrati.path
      : null;
    data.image_english = req.files.image_english
      ? req.files.image_english.path
      : null;
    const v = new Validator(data, {
      tour_number: "required",
      tour_name: "required",
    });
    const matched = await v.check();
    if (!matched) {
      return res.status(300).send(v.errors);
    }

    tourManagement
      .findByPk(req.params.tour_id)
      .then((existtourmanagement) => {
        if (!existtourmanagement) {
          res.status(300).send({
            error: { message: "Tour number not Found" },
          });
        } else {
          tourManagement
            .findOne({
              where: {
                tour_number: data.tour_number,
                is_deleted: 0,
                tour_id: { [Op.ne]: req.params.tour_id },
              },
            })
            .then(async (nameResult) => {
              if (nameResult) {
                res.status(300).send({
                  error: { message: "Tour Number already in use!" },
                });
              } else {
                existtourmanagement
                  .update({
                    tour_number: data.tour_number,
                    tour_name: data.tour_name,
                    tour_days: data.tour_days,
                    file_number: data.file_number,
                    tour_instruction: data.tour_instruction,
                    status: data.status,
                    page_title: data.page_title,
                    meta_keyword: data.meta_keyword,
                    meta_description: data.meta_description,
                    image_gujrati: data.image_gujrati,
                    image_english: data.image_english,
                  })
                  .then(async function (updatedtourmanagement) {
                    if (updatedtourmanagement) {
                      await activityLogger.recordLog(
                        null,
                        "Tour_Management",
                        "UPDATE",
                        `Tour updated: ${data.tour_name} (Tour NO: ${data.tour_number})`,
                        req,
                      );

                      res.send({
                        message: "Tour has been updated successfully.",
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
            });
        }
      })
      .catch((err) => {
        res.status(300).send({
          error: { message: err.message || "Something went wrong" },
        });
      });
  });
};

// Delete tourmanagement
exports.delete = (req, res) => {
  tourManagement
    .findByPk(req.params.tour_id)
    .then((tourmanagement) => {
      if (!tourmanagement) {
        return res.status(300).send({
          error: { message: "Tour not Found" },
        });
      }

      // 👉 Store values before update
      const tourName = tourmanagement.tour_name;
      const tourNumber = tourmanagement.tour_number;

      tourmanagement
        .update({
          is_deleted: 1,
        })
        .then(async function (updatedtourmanagement) {
          if (updatedtourmanagement) {
            await activityLogger.recordLog(
              null,
              "Tour_Management",
              "DELETE",
              `Tour deleted: ${tourName} (Tour No: ${tourNumber})`,
              req,
            );

            res.send({
              message: `Tour "${tourName}" (Tour No: ${tourNumber}) has been deleted successfully.`,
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
