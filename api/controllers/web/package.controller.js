const config = require("../../config/config.js");
const db = require("../../models");
const Op = db.Op;
const package = db.package;
const package_iternary = db.package_iternary;
const package_rate = db.package_rate;
const { Validator } = require("node-input-validator");
const multipart = require("connect-multiparty");
const multipartMiddleware = multipart({ uploadDir: "uploads" });

// Get All package
exports.findAllActiveData = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        package_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        destination_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package_code: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package_detail: {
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
        included: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        not_included: {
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
      {
        package_terms: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "package_type";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "package_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "destination_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "package_code";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "package_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "package_detail";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "page_title";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "meta_keyword";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "meta_description";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "not_included";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "included";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "package_terms";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 11) {
      orderColumn = "image_gujrati";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "image_english";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  package
    .findAll({
      where: {
        is_deleted: 0,
        is_active: 1,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "package_id",
        "package_type",
        "destination_type",
        "package_code",
        "package_name",
        "package_detail",
        "page_title",
        "meta_keyword",
        "meta_description",
        "included",
        "not_included",
        "package_terms",
        "image_gujrati",
        "image_english",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (packages) => {
      package
        .count({
          where: {
            is_deleted: 0,
            is_active: 1,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: packages,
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

// Get All package
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        package_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        destination_type: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package_code: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        package_detail: {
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
        included: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        not_included: {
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
      {
        package_terms: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "package_type";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "package_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 1) {
      orderColumn = "destination_type";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 2) {
      orderColumn = "package_code";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 3) {
      orderColumn = "package_name";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 4) {
      orderColumn = "package_detail";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 5) {
      orderColumn = "page_title";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 6) {
      orderColumn = "meta_keyword";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 7) {
      orderColumn = "meta_description";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 8) {
      orderColumn = "not_included";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 9) {
      orderColumn = "included";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 10) {
      orderColumn = "package_terms";
      order = req.body.order[0].dir.toUpperCase();
    } else if (req.body.order[0].column == 11) {
      orderColumn = "image_gujrati";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "image_english";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  package
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: [
        "package_id",
        "package_type",
        "destination_type",
        "package_code",
        "package_name",
        "package_detail",
        "page_title",
        "meta_keyword",
        "meta_description",
        "included",
        "not_included",
        "package_terms",
        "image_gujrati",
        "image_english",
        "is_active",
      ],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (packages) => {
      package
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: packages,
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
  package
    .findAll({
      attributes: [
        "package_id",
        "package_type",
        "destination_type",
        "package_code",
        "package_name",
        "package_detail",
        "page_title",
        "meta_keyword",
        "meta_description",
        "included",
        "not_included",
        "image_gujrati",
        "image_english",
        "package_terms",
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

// Get Single package Detail
exports.findDetail = (req, res) => {
  package
    .findByPk(req.params.package_id)
    .then(async (packageResult) => {
      if (packageResult) {
        res.send(packageResult);
      } else {
        res.status(300).send({
          error: { message: "Package not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create package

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
      package_type: "required",
      destination_type: "required",
      package_code: "required",
      package_name: "required",
    });
    const matched = await v.check();
    if (!matched) {
      return res.status(300).send(v.errors);
    }
    package
      .findOne({
        where: {
          package_code: data.package_code,
          is_deleted: 0,
        },
      })
      .then(async (nameResult) => {
        if (nameResult) {
          res.status(300).send({
            error: { message: "Package-Code already in use!" },
          });
        } else {
          package
            .create({
              package_type: data.package_type,
              destination_type: data.destination_type,
              package_code: data.package_code,
              package_name: data.package_name,
              package_detail: data.package_detail,
              page_title: data.page_title,
              meta_keyword: data.meta_keyword,
              meta_description: data.meta_description,
              included: data.included,
              not_included: data.not_included,
              is_active: data.is_active,
              image_gujrati: data.image_gujrati,
              image_english: data.image_english,
              package_terms: data.package_terms,
            })
            .then(function (addedPackage) {
              if (addedPackage) {
                res.send({
                  message: "Package has been added successfully.",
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

// Get Single package id
exports.findOne = (req, res) => {
  package
    .findByPk(req.params.package_id)
    .then((packageResult) => {
      if (packageResult) {
        res.send(packageResult);
      } else {
        res.status(300).send({
          error: { message: "Package-Id not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update package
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
      package_type: "required",
      destination_type: "required",
      package_code: "required",
      package_name: "required",
    });
    const matched = await v.check();
    if (!matched) {
      return res.status(300).send(v.errors);
    }
    package
      .findByPk(req.params.package_id)
      .then((existPackage) => {
        if (!existPackage) {
          res.status(300).send({
            error: { message: "Package not Found" },
          });
        } else {
          existPackage
            .update({
              package_type: data.package_type,
              destination_type: data.destination_type,
              package_code: data.package_code,
              package_name: data.package_name,
              package_detail: data.package_detail,
              page_title: data.page_title,
              meta_keyword: data.meta_keyword,
              meta_description: data.meta_description,
              included: data.included,
              not_included: data.not_included,
              is_active: data.is_active,
              image_gujrati: data.image_gujrati,
              image_english: data.image_english,
              package_terms: data.package_terms,
            })
            .then(function (updatedPackage) {
              if (updatedPackage) {
                if (updatedPackage) {
                  res.send({
                    message: "Package has been updated successfully.",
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
  });
};

//--------------- Delete Package----------------------
exports.delete = (req, res) => {
  package
    .findByPk(req.params.package_id)
    .then((package) => {
      if (!package) {
        res.status(300).send({
          error: { message: "Package not Found" },
        });
      } else {
        package
          .update({
            is_deleted: 1,
          })
          .then(function (updatedPackage) {
            if (updatedPackage) {
              res.send({
                message: "Package has been deleted successfully.",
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

//---------------Package Itinerary----------------------
exports.findItinerary = (req, res) => {
  package_iternary
    .findAll({
      where: { package_id: req.params.package_id },
    })
    .then((Result) => {
      if (Result) {
        res.send(Result);
      } else {
        res.status(404).send({
          error: { message: "Package not found." },
        });
      }
    })
    .catch((err) => {
      console.error("Error:", err);
      res.status(500).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update multiple package_iternary records
exports.updateMultiple = async (req, res) => {
  const dataArray = req.body.iternary;
  const package_id = req.params.package_id;
  try {
    const existingpackageIternary = await package_iternary.findAll({
      where: {
        package_id: package_id,
      },
    });
    const existingIds = existingpackageIternary.map((route) => route.id);
    const idsToRemove = existingIds.filter(
      (id) => !dataArray.some((data) => data.id === id)
    );
    const idsToUpdate = dataArray.filter((data) =>
      existingIds.includes(data.id)
    );
    if (idsToRemove.length > 0) {
      await package_iternary.destroy({
        where: {
          id: idsToRemove,
          package_id: package_id,
        },
      });
    }
    for (const data of idsToUpdate) {
      await package_iternary.update(
        {
          day_no: data.day_no,
          package_id: data.package_id,
          place: data.place,
          iternary: data.iternary,
          night_hold: data.night_hold,
          hotel_name: data.hotel_name,
          index_no: data.index_no,
        },
        {
          where: {
            id: data.id,
            package_id: package_id,
          },
        }
      );
    }

    const idsToAdd = dataArray.filter((data) => !existingIds.includes(data.id));
    for (const data of idsToAdd) {
      await package_iternary.create({
        day_no: data.day_no,
        package_id: data.package_id,
        place: data.place,
        iternary: data.iternary,
        night_hold: data.night_hold,
        hotel_name: data.hotel_name,
        index_no: data.index_no,
      });
    }
    res.send({
      message: "Package Iternary records have been updated successfully.",
    });
  } catch (err) {
    if (err.error) {
      res.status(400).send(err);
    } else {
      res.status(400).send({
        error: { message: err.message || "Something went wrong" },
      });
    }
  }
};

// ---------------get Rates data-------------
exports.findpackageRates = (req, res) => {
  package_rate
    .findAll({
      where: { package_id: req.params.package_id },
    })
    .then((Result) => {
      if (Result) {
        res.send(Result);
      } else {
        res.status(404).send({
          error: { message: "Package not found." },
        });
      }
    })
    .catch((err) => {
      console.error("Error:", err);
      res.status(500).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};
// Update multiple rate records
exports.updateMultipleRates = async (req, res) => {
  const dataArray = req.body.packagerate;
  const package_id = req.params.package_id;
  try {
    // Find all existing tourrate records for the given tour_no
    const existingRate = await package_rate.findAll({
      where: {
        package_id: package_id,
      },
    });
    const existingIds = existingRate.map((route) => route.id);
    // Identify IDs to remove and IDs to update
    const idsToRemove = existingIds.filter(
      (id) => !dataArray.some((data) => data.id === id)
    );
    const idsToUpdate = dataArray.filter((data) =>
      existingIds.includes(data.id)
    );
    // Remove tourrate records with IDs that need to be removed
    if (idsToRemove.length > 0) {
      await package_rate.destroy({
        where: {
          id: idsToRemove,
          package_id: package_id,
        },
      });
    }
    // Update existing tourrate records
    for (const data of idsToUpdate) {
      await package_rate.update(
        {
          package_id: data.package_id,
          fromdate: data.fromdate,
          todate: data.todate,
          ac_nonac: data.ac_nonac,
          type: data.type,
          pricing_type: data.pricing_type,
          price: data.price,
        },
        {
          where: {
            id: data.id,
            package_id: package_id,
          },
        }
      );
    }
    // Create new tourrate records for IDs that need to be added
    const idsToAdd = dataArray.filter((data) => !existingIds.includes(data.id));
    for (const data of idsToAdd) {
      await package_rate.create({
        package_id: data.package_id,
        fromdate: data.fromdate,
        todate: data.todate,
        ac_nonac: data.ac_nonac,
        type: data.type,
        pricing_type: data.pricing_type,
        price: data.price,
      });
    }
    res.send({
      message: "Package Rate records have been updated successfully.",
    });
  } catch (err) {
    if (err.error) {
      res.status(400).send(err);
    } else {
      res.status(400).send({
        error: { message: err.message || "Something went wrong" },
      });
    }
  }
};
