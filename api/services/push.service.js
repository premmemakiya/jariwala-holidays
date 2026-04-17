const webpush = require("web-push");
const db = require("../models");
const PushSubscriptions = db.push_subscriptions;

console.log("PushSubscriptions model loaded:", !!PushSubscriptions);

webpush.setVapidDetails(
    "mailto:keval192837@gmail.com",
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
);

exports.subscribe = async (sub) => {
    console.log("Push Subscribe request received:", JSON.stringify(sub).substring(0, 100) + "...");
    if (!sub || !sub.endpoint) {
        console.warn("Invalid subscription object received");
        return;
    }

    try {
        const payload = {
            endpoint: sub.endpoint,
            p256dh: (sub.keys && sub.keys.p256dh) ? sub.keys.p256dh : "",
            auth: (sub.keys && sub.keys.auth) ? sub.keys.auth : ""
        };

        console.log("Storing subscription for endpoint:", payload.endpoint.substring(0, 30));

        // Check if endpoint already exists
        const existing = await PushSubscriptions.findOne({ where: { endpoint: sub.endpoint } });

        if (!existing) {
            await PushSubscriptions.create(payload);
            console.log("New subscription created in database.");
        } else {
            await PushSubscriptions.update(payload, { where: { id: existing.id } });
            console.log("Existing subscription updated in database.");
        }
    } catch (err) {
        console.error("Database Subscribe Error:", err.message);
    }
};

exports.sendNotification = async (payload) => {
    console.log("Sending Push Notification to all subscribers:", payload.title);
    const pushPayload = JSON.stringify(payload);

    try {
        const subscriptions = await PushSubscriptions.findAll();
        console.log(`Found ${subscriptions.length} active subscriptions in DB.`);

        subscriptions.forEach(subModel => {
            const sub = {
                endpoint: subModel.endpoint,
                keys: {
                    p256dh: subModel.p256dh,
                    auth: subModel.auth
                }
            };

            webpush.sendNotification(sub, pushPayload).then(() => {
                console.log("Push sent successfully to:", subModel.id);
            }).catch(async (err) => {
                if (err.statusCode === 410 || err.statusCode === 404) {
                    // Subscription expired or no longer valid, delete from DB
                    await PushSubscriptions.destroy({ where: { id: subModel.id } });
                } else {
                    console.error("Push Error for endpoint:", subModel.id, err.message);
                }
            });
        });
    } catch (dbErr) {
        console.error("Database Fetch Subscriptions Error:", dbErr.message);
    }
};
