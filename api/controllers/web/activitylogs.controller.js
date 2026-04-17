const db = require("../../models");
const ActivityLogs = db.activity_logs;
const Notifications = db.notifications;
const socketIO = require("../../socket");
const pushService = require("../../services/push.service");
const config = require("../../config/config.js");
const User = db.user;
const Role = db.role;

exports.recordLog = async (
  userId,
  controllerName,
  actionName,
  comment,
  req,
) => {
  try {
    // ✅ Only logged-in user
    let finalUserId = userId;

    if ((!finalUserId || finalUserId === "System") && req) {
      finalUserId = req.user?.id || "System";
    }

    const ip =
      req.headers["x-forwarded-for"] ||
      req.connection.remoteAddress ||
      req.ip ||
      "127.0.0.1";

    await ActivityLogs.create({
      user_id: finalUserId ? String(finalUserId) : "System",
      controller: controllerName || "System",
      action: actionName || "No Action",
      comment: comment || "",
      ip_address: ip,
      browser_detail: req ? req.headers["user-agent"] || "Unknown" : "Internal",
    });

    // ✅ Only req.user (NO req.body.user)
    let actorName = "System User";

    if (req?.user?.first_name) {
      actorName = `${req.user.first_name} ${req.user.last_name || ""}`;
    } else if (finalUserId && finalUserId !== "System") {
      const userData = await User.findByPk(finalUserId);

      if (userData) {
        actorName = `${userData.first_name} ${userData.last_name || ""}`;
      }
    }

    try {
      const newNoti = await Notifications.create({
        title: `${actorName} performed ${actionName}`,
        message: comment || `${actionName} activity in ${controllerName}.`,
        type: controllerName,
        user_id: finalUserId ? String(finalUserId) : "0",
        is_read: false,
      });

      try {
        socketIO.getIO().emit("new_notification", newNoti);

        pushService.sendNotification({
          title: newNoti.title,
          body: newNoti.message,
          icon: "/assets/img/logo.png",
        });
      } catch (sErr) {}
    } catch (notiError) {
      console.error("Failed to create Notification:", notiError.message);
    }
  } catch (error) {
    console.error("Error saving Activity Log:", error);
  }
};

// API function to get all logs

exports.findAll = async (req, res) => {
  try {
    const logs = await ActivityLogs.findAll({
      order: [["created_at", "DESC"]],
      limit: req.body.length || 10,
    });
    res.send({ data: logs });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
