const db = require("../../models");
const Notifications = db.notifications;
const { Op } = require("sequelize");

exports.findUnread = async (req, res) => {
  try {
    const notifications = await Notifications.findAll({
      where: { is_read: false },
      order: [["created_at", "DESC"]],
      limit: 20,
    });
    res.send({ data: notifications });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notifications.findByPk(req.params.id);
    if (notification) {
      await notification.update({ is_read: true });
      res.send({ message: "Notification marked as read" });
    } else {
      res.status(404).send({ message: "Notification not found" });
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

exports.markAllAsRead = async (req, res) => {
  try {
    await Notifications.update(
      { is_read: true },
      { where: { is_read: false } },
    );
    res.send({ message: "All notifications marked as read" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

exports.findAll = async (req, res) => {
  try {
    let whereCondition = { is_deleted: 0 };

    if (req.body.search && req.body.search.value) {
      whereCondition[Op.or] = [
        { title: { [Op.like]: "%" + req.body.search.value + "%" } },
        { message: { [Op.like]: "%" + req.body.search.value + "%" } },
      ];
    }

    const data = await Notifications.findAll({
      where: whereCondition,
      attributes: [
        "id",
        "title",
        "message",
        "type",
        "is_read",
        "user_id",
        "created_at",
      ],

      // 🔥 JOIN user table
      include: [
        {
          model: db.user,
          as: "user",
          attributes: ["id", "first_name", "last_name", "email"], // tamara user fields mukvo
        },
      ],

      order: [["created_at", "DESC"]],
      offset: req.body.start || 0,
      limit: req.body.length || 10,
    });

    const total = await Notifications.count({ where: whereCondition });

    res.send({
      data,
      total,
      filtercount: total,
    });
  } catch (err) {
    res.status(500).send({
      error: err.message,
    });
  }
};

exports.deleteNotification = async (req, res) => {
  try {
    const notification = await Notifications.findByPk(req.params.id);

    if (!notification) {
      return res.status(404).send({
        message: "Notification not found",
      });
    }

    // 🔥 Soft delete
    await notification.update({ is_deleted: 1 });

    res.send({
      message: "Notification deleted successfully",
    });
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};
