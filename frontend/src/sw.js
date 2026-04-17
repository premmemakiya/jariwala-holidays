// Service Worker for Push Notifications
self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(clients.claim());
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();

  // Explicit target for Admin Dashboard
  const targetUrl = new URL("/dashboard", self.location.origin).href;

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then(function (clientList) {
        // Attempt to navigate/focus existing client
        for (let i = 0; i < clientList.length; i++) {
          let client = clientList[i];
          if (
            client.url.startsWith(self.location.origin) &&
            "focus" in client
          ) {
            try {
              // Using .catch on the promise to handle "not the active service worker" error gracefully
              return client
                .navigate(targetUrl)
                .then((c) => c.focus())
                .catch(() => {
                  if (clients.openWindow) return clients.openWindow(targetUrl);
                });
            } catch (err) {
              continue;
            }
          }
        }

        // Fallback: Open a fresh new window if no suitable client found
        if (clients.openWindow) {
          return clients.openWindow(targetUrl);
        }
      })
  );
});

self.addEventListener("push", function (event) {
  let data = { title: "Notification", body: "New activity recorded." };
  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data = { title: "Notification", body: event.data.text() };
    }
  }

  // Force clean title
  const title = data.title || "New Notification";
  const options = {
    body: data.body || "Something happened in the ERP.",
    icon: "/assets/img/jariwala_pvt_logo.png",
    badge: "/assets/img/jariwala_pvt_logo.png",
    data: data,
    requireInteraction: true, // Keep it visible until the admin clicks
    actions: [{ action: "view", title: "Open Dashboard" }]
  };

  event.waitUntil(self.registration.showNotification(title, options));
});
