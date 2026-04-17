const config = require("../../config/config.js");
const db = require("../../models");
const Op = db.Op;
const package_image = db.package_image;
const { Validator } = require("node-input-validator");
const multipart = require("connect-multiparty");
const multipartMiddleware = multipart({ uploadDir: "uploads" });

// Get All package_image
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        package_id: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        image: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }

  var orderColumn = "package_id";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "package_id";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "image";
      order = req.body.order[0].dir.toUpperCase();
    }
  }

  package_image
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["package_image_id", "package_id", "image"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (PackageImage) => {
      package_image
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: PackageImage,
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
  package_image
    .findAll({
      attributes: ["package_image_id", "package_id", "image"],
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

// Get Single Package_image Detail
exports.findDetail = (req, res) => {
  tournumber
    .findByPk(req.params.package_image_id)
    .then(async (ImageResult) => {
      if (ImageResult) {
        res.send(ImageResult);
      } else {
        res.status(300).send({
          error: { message: "Package-Image not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create package_image

exports.create = async (req, res) => {
  multipartMiddleware(req, res, async (err) => {
    if (err) {
      console.error("Image upload error:", err);
      return res.status(300).send({
        error: { message: "Image upload failed!" },
      });
    }
    const data = req.body;
    data.image = req.files.image ? req.files.image.path : null;
    const v = new Validator(data, {
      package_id: "required",
      image: "required",
    });
    const matched = await v.check();
    if (!matched) {
      return res.status(300).send(v.errors);
    }
    package_image
      .findOne({
        where: {
          is_deleted: 0,
        },
      })
      .then(async (nameResult) => {
        package_image
          .create({
            package_id: data.package_id,
            image: data.image,
          })
          .then(function (addedImage) {
            if (addedImage) {
              res.send({
                message: "Package-Image has been added successfully.",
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
      })
      .catch((err) => {
        res.status(300).send({
          error: { message: err.message || "Something went wrong" },
        });
      });
  });
};

// Get Single Package_image
exports.findOne = (req, res) => {
  package_image
    .findByPk(req.params.package_image_id)
    .then((imageResult) => {
      if (imageResult) {
        res.send(imageResult);
      } else {
        res.status(300).send({
          error: { message: "Package-Image not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update Package-Image
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    package_id: "required",
    image: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  package_image
    .findByPk(req.params.package_image_id)
    .then((existImage) => {
      if (!existImage) {
        res.status(300).send({
          error: { message: "Image not Found" },
        });
      } else {
        existImage
          .update({
            package_id: data.package_id,
            image: data.image,
          })
          .then(function (updatedImage) {
            if (updatedImage) {
              if (updatedImage) {
                res.send({
                  message: "Package-Image has been updated successfully.",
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

//--------------- Delete tourNo----------------------
exports.delete = (req, res) => {
  package_image
    .findByPk(req.params.package_image_id)
    .then((package_image) => {
      if (!package_image) {
        res.status(300).send({
          error: { message: "Package-Image not Found" },
        });
      } else {
        package_image
          .update({
            is_deleted: 1,
          })
          .then(function (updatedtourNo) {
            if (updatedtourNo) {
              res.send({
                message: "Package-Image has been deleted successfully.",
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
