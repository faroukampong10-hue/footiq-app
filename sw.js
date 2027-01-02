// Pitchara service worker: opens the app offline / fast, and shows goal / kick-off / full-time notifications.
const CACHE = "pitchara-v21";
const SHELL = ["./", "index.html", "i18n.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "data.json"];
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.allSettled(SHELL.map(u => c.add(u)));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if ((k.indexOf("footiq-") === 0 || k.indexOf("pitchara-") === 0) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
// Network first (so you always get the newest app and data when online), saved copy when the network is slow or gone.
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const url = new URL(r.url);
  if (url.origin !== location.origin || url.pathname.endsWith("/sw.js")) return;
  const key = new Request(url.origin + url.pathname);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(r).then(res => { if (res && res.ok) cache.put(key, res.clone()); return res; });
    net.catch(() => {});
    try {
      return await Promise.race([net, new Promise((_, rej) => setTimeout(() => rej(new Error("slow")), 3500))]);
    } catch (x) {
      const hit = await cache.match(key) || (r.mode === "navigate" ? (await cache.match("index.html")) || (await cache.match("./")) : null);
      if (hit) return hit;
      return net;
    }
  })());
});
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "Pitchara", body: e.data ? e.data.text() : "" }; }
  e.waitUntil((async () => {
    // when the app is open and on screen it shows its own banner, so skip the system one
    const cs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (!d.force && cs.some(c => c.visibilityState === "visible")) return;
    await self.registration.showNotification(d.title || "Pitchara", {
      body: d.body || "", tag: d.tag || "pitchara", renotify: true,
      icon: "icon-192.png", badge: "icon-192.png", vibrate: [200, 100, 200], data: { url: d.url || "./" }
    });
  })());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (cs.length) { try { cs[0].postMessage({ fiqGo: url }); await cs[0].focus(); } catch (x) {} return; }
    await self.clients.openWindow(url);
  })());
});
