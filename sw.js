// FootIQ service worker: shows goal / kick-off / full-time notifications sent by the push-send function.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "FootIQ", body: e.data ? e.data.text() : "" }; }
  e.waitUntil((async () => {
    // when the app is open and on screen it shows its own banner, so skip the system one
    const cs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (!d.force && cs.some(c => c.visibilityState === "visible")) return;
    await self.registration.showNotification(d.title || "FootIQ", {
      body: d.body || "", tag: d.tag || "footiq", renotify: true,
      icon: "icon-192.png", badge: "icon-192.png", vibrate: [200, 100, 200], data: { url: d.url || "./" }
    });
  })());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (cs.length) { try { await cs[0].focus(); } catch (x) {} return; }
    await self.clients.openWindow(url);
  })());
});
