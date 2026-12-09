/* BoardReady offline shell. Every release must have a new RELEASE and refreshed integrity hashes. */
const RELEASE = "1.4.7";
const PREFIX = "boardready:" + new URL(self.registration.scope).pathname + ":";
const CACHE = PREFIX + RELEASE;
const ASSETS = {
  "./index.html": "sha256-FXTGlqlWaJrWdoyLE3lLxny7PYGPqQS+1LPv2pys6RU=",
  "./css/styles.css": "sha256-ia3ixWaPdzNhsE27DABCcipO616HM5OnkOY5orW+7q8=",
  "./data/content.js": "sha256-QHQk39ovgQwaQ5oUr2gBBaCih1USNkfFNmosvAr6B6s=",
  "./js/storage.js": "sha256-2ogG34p5RRJl82L6wcuaoCd8XvbcO03I61rUZFZUJ3o=",
  "./js/boot.js": "sha256-XISd0GVQ0cXtF00RTk1uv9OFOw9PjPPHhuHQrrESnso=",
  "./js/app.js": "sha256-mIHJqZc61/gLuE1sMFfnDbaBJNxo7cNrt0EixjHoReY=",
  "./js/pwa.js": "sha256-CVAqcQZg03/HdPmco6pWteScUbLhtginOTk7H8ce6AA=",
  "./manifest.webmanifest":
    "sha256-NeQ/Dz6DwCwGG1S2yW1AQ+EtHTvpx4GoSTdQlo6C2rI=",
  "./assets/icons/icon-192.png":
    "sha256-l797cdqevTiSYyoXiyhFPG+79P2qX+GCm/72/MVqcEY=",
  "./assets/icons/icon-512.png":
    "sha256-XjsYa5BnU+GgzOy0oJ45nRdz/1gf8InVGa2UXpbLUG8=",
  "./assets/icons/apple-touch-icon.png":
    "sha256-kpG+K31ht295/Qg8M8NXhg5LmarzYx8s2svbMAJRnYg=",
  "./assets/icons/maskable-512.png":
    "sha256-XjsYa5BnU+GgzOy0oJ45nRdz/1gf8InVGa2UXpbLUG8=",
};
const URLS = Object.keys(ASSETS).map(
    (p) => new URL(p, self.registration.scope).href,
  ),
  INDEX = URLS[0];
const INTEGRITY = new Map(
  Object.keys(ASSETS).map((p) => [
    new URL(p, self.registration.scope).href,
    ASSETS[p],
  ]),
);
function verifiedRequest(url) {
  return new Request(url, { cache: "reload", integrity: INTEGRITY.get(url) });
}
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        await cache.addAll(URLS.map(verifiedRequest));
      } catch (error) {
        await caches.delete(CACHE);
        throw error;
      }
    })(),
  );
});
// Do not skipWaiting: active study sessions keep the original app version.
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
      const response = await fetch(verifiedRequest(key));
      if (!response.ok) throw Error("Required release file unavailable");
      try {
        await cache.put(key, response.clone());
      } catch (e) {}
      return response;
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
        event.ports[0].postMessage({ ready: false, release: RELEASE });
      }
    })(),
  );
});
