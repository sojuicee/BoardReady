/* BoardReady offline shell. Bump RELEASE for every asset change. */
const RELEASE = "1.4.6";
const PREFIX = "boardready:" + new URL(self.registration.scope).pathname + ":";
const CACHE = PREFIX + RELEASE;
const PATHS = [
  "./index.html",
  "./css/styles.css",
  "./data/content.js",
  "./js/storage.js",
  "./js/boot.js",
  "./js/app.js",
  "./js/pwa.js",
  "./manifest.webmanifest",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/maskable-512.png",
];
const URLS = PATHS.map((p) => new URL(p, self.registration.scope).href),
  INDEX = URLS[0];
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(
        URLS.map((url) => new Request(url, { cache: "reload" })),
      );
    })(),
  );
});
// Do not skipWaiting: open study sessions keep the original app version.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(PREFIX) && name !== CACHE)
          await caches.delete(name);
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope);
  const isEntry =
    req.mode === "navigate" &&
    (url.pathname === scope.pathname ||
      url.pathname === new URL(INDEX).pathname);
  if (!isEntry && !URLS.includes(url.href)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE),
        key = isEntry ? INDEX : url.href,
        hit = await cache.match(key);
      if (hit) return hit;
      return fetch(req);
    })(),
  );
});
self.addEventListener("message", (event) => {
  if (!event.data || event.data.type !== "CHECK_OFFLINE" || !event.ports[0])
    return;
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(CACHE),
          matches = await Promise.all(URLS.map((url) => cache.match(url)));
        event.ports[0].postMessage({
          ready: matches.every(Boolean),
          release: RELEASE,
        });
      } catch (e) {
        event.ports[0].postMessage({ ready: false });
      }
    })(),
  );
});
