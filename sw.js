const CACHE = "campus-klub-v2.0.2";
const ASSETS = ["./", "index.html", "styles.css", "app.js", "data.js", "config.js", "icon.svg", "icon-192.png", "manifest.webmanifest", "fonts/Audiowide.ttf", "fonts/GoogleSans-Regular.ttf", "fonts/GoogleSans-Medium.ttf", "fonts/GoogleSans-Bold.ttf", "sync.js"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).then((response) => {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match(event.request).then((cached) => cached || caches.match("index.html"))));
});
