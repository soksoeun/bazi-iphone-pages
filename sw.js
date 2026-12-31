/* ប៉ាជឺ 八字 offline cache, v120.0 */
const C = "bazi-v120.0";
const FILES = ["./","./index.html","./manifest.webmanifest","./apple-touch-icon.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(C).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith("bazi-") && k !== C).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then((hit) => {
    const net = fetch(r).then((res) => {
      if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(C).then((c) => c.put(r, copy)); }
      return res;
    }).catch(() => hit || caches.match("./index.html"));
    return hit || net;
  }));
});
