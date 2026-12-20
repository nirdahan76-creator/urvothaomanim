// מטמון לעבודה גם בלי קליטה במתחם
const CACHE = "uravot-v24";
const FILES = ["./", "index.html", "data.js", "manifest.json", "icon.svg", "icon-180.png", "logo.jpg", "brand.css", "fonts/fonts.css", "fonts/assistant-he.woff2", "fonts/assistant-lat.woff2", "fonts/notohe-he.woff2", "fonts/notohe-lat.woff2", "icon-192.png", "icon-512.png", "mapcore.js", "events.js", "en.js", "i18n.js", "vendor/leaflet.js", "vendor/jsQR.js", "vendor/leaflet.css", "vendor/leaflet.markercluster.js", "vendor/MarkerCluster.css", "vendor/images/layers.png", "vendor/images/layers-2x.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// קודם רשת (כדי לקבל עדכונים), ואם אין – מהמטמון
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.hostname === "api.github.com" || /\/editor(\.html)?$/.test(url.pathname) || url.pathname.endsWith(".mp4")) return; // העורך תמיד מהרשת
  // data.js – תמיד לבדוק מול השרת אם יש גרסה חדשה (העורך מפרסם אותה)
  const req = url.origin === location.origin && url.pathname.endsWith("/data.js") ? fetch(e.request.url, {cache: "no-cache"}) : fetch(e.request);
  e.respondWith(req.then(r => {
    if (r.type === "opaqueredirect") return r;   // הפניה (למשל index.html ← / באירוח החדש) – לא שומרים במטמון
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(async () => {
    const c = await caches.match(e.request);
    return e.request.mode === "navigate" && (!c || c.redirected) && /\/(index\.html)?$/.test(url.pathname) ? caches.match("./") : c;   // פתיחה בלי קליטה
  }));
});
