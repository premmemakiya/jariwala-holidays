const db = require("../../models");
const instructionManagement = db.instructionManagement;
const Op = db.Op;
const { Validator } = require("node-input-validator");

// Get All Instruction
exports.findAll = (req, res) => {
  var whereOrStatement = [{ is_deleted: 0 }];
  if (req.body.search && req.body.search.value) {
    whereOrStatement = [
      {
        instruction_name: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
      {
        instruction_detail: {
          [Op.like]: "%" + req.body.search.value + "%",
        },
      },
    ];
  }
  var orderColumn = "instruction_name";
  var order = "ASC";
  if (req.body.order && req.body.order.length) {
    if (req.body.order[0].column == 0) {
      orderColumn = "instruction_name";
      order = req.body.order[0].dir.toUpperCase();
    } else {
      orderColumn = "instruction_detail";
      order = req.body.order[0].dir.toUpperCase();
    }
  }
  instructionManagement
    .findAll({
      where: {
        is_deleted: 0,
        [Op.or]: whereOrStatement,
      },
      attributes: ["id", "instruction_name", "instruction_detail"],
      order: [[orderColumn, order]],
      offset: req.body.start,
      limit: req.body.length,
      subQuery: false,
    })
    .then(async (instruction) => {
      instructionManagement
        .count({
          where: {
            is_deleted: 0,
            [Op.or]: whereOrStatement,
          },
        })
        .then(async (counts) => {
          res.send({
            data: instruction,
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
  instructionManagement
    .findAll({
      attributes: ["id", "instruction_name", "instruction_detail"],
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

// Get Single Instruction Detail
exports.findDetail = (req, res) => {
  instructionManagement
    .findByPk(req.params.id)
    .then(async (instruction) => {
      if (instruction) {
        res.send(instruction);
      } else {
        res.status(300).send({
          error: { message: "Instruction not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Create Instruction
exports.create = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    instruction_name: "required",
    instruction_detail: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  instructionManagement
    .findOne({
      where: { instruction_detail: data.instruction_detail, is_deleted: 0 },
    })
    .then(async (instructionResult) => {
      if (instructionResult) {
        res.status(300).send({
          error: { message: "instruction already in use!" },
        });
      } else {
        instructionManagement
          .create({
            instruction_name: data.instruction_name,
            instruction_detail: data.instruction_detail,
          })
          .then(function (addedInstruction) {
            if (addedInstruction) {
              res.send({
                message: "Instruction has been added successfully.",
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

// Get Single Instruction
exports.findOne = (req, res) => {
  instructionManagement
    .findByPk(req.params.id)
    .then((InstructionResult) => {
      if (InstructionResult) {
        res.send(InstructionResult);
      } else {
        res.status(300).send({
          error: { message: "Instruction not found." },
        });
      }
    })
    .catch((err) => {
      res.status(300).send({
        error: { message: err.message || "Something went wrong" },
      });
    });
};

// Update Instruction
exports.update = async (req, res) => {
  const data = req.body;
  const v = new Validator(data, {
    instruction_name: "required",
    instruction_detail: "required",
  });
  const matched = await v.check();
  if (!matched) {
    return res.status(300).send(v.errors);
  }
  instructionManagement
    .findByPk(req.params.id)
    .then((existInstruction) => {
      if (!existInstruction) {
        res.status(300).send({
          error: { message: "Instruction not Found" },
        });
      } else {
        existInstruction
          .update({
            instruction_name: data.instruction_name,
            instruction_detail: data.instruction_detail,
          })
          .then(function (updatedInstruction) {
            if (updatedInstruction) {
              if (updatedInstruction) {
                res.send({
                  message: "Instruction has been updated successfully.",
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

//------------- Delete Instruction--------------------
exports.delete = (req, res) => {
  instructionManagement
    .findByPk(req.params.id)
    .then((instructionManagement) => {
      if (!instructionManagement) {
        res.status(300).send({
          error: { message: "Instruction not Found" },
        });
      } else {
        instructionManagement
          .update({
            is_deleted: 1,
          })
          .then(function (updatedInstruction) {
            if (updatedInstruction) {
              res.send({
                message: "Instruction has been deleted successfully.",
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
