/* BoardReady offline shell. Every release must have a new RELEASE and refreshed integrity hashes. */
const RELEASE = "1.4.8";
const PREFIX = "boardready:" + new URL(self.registration.scope).pathname + ":";
const ASSETS = {
  "./index.html": "sha256-tFXiNPEUv1XBbCBMS5zoMjdLn8v8Ojq+PlGBANX7RCI=",
  "./css/styles.css": "sha256-aXVirSZkO+4TLml/NRqA4LWdgTShN4+AHe4ymX07SIU=",
  "./data/content.js": "sha256-gvvkP2CNaQ8A5Exnzh4UzGESqBk4aNAGwjTRsNaiDuQ=",
  "./js/storage.js": "sha256-hSZJ+CA3KSkw4IdJfPNgf271gFZiZBb5nKci/EFwoZY=",
  "./js/boot.js": "sha256-M137DEekVgqpxC53z3YdaTZXZFIEQkrJjqsg5lUgKuE=",
  "./js/app.js": "sha256-vEWLJNHckc2M7IadJ0AeKr2PLkyUlEBeRBdDbMCCif4=",
  "./js/pwa.js": "sha256-eXuJXbVvKsPBk+5ENpR0NCez+AsLTjq0/hwJF7RLlIg=",
  "./manifest.webmanifest": "sha256-onEjjTiNFGpweaedw6/Q1RmVfjbxPeowiIQgLhNAQTE=",
  "./assets/icons/icon-192.png": "sha256-l797cdqevTiSYyoXiyhFPG+79P2qX+GCm/72/MVqcEY=",
  "./assets/icons/icon-512.png": "sha256-XjsYa5BnU+GgzOy0oJ45nRdz/1gf8InVGa2UXpbLUG8=",
  "./assets/icons/apple-touch-icon.png": "sha256-kpG+K31ht295/Qg8M8NXhg5LmarzYx8s2svbMAJRnYg=",
  "./assets/icons/maskable-512.png": "sha256-XjsYa5BnU+GgzOy0oJ45nRdz/1gf8InVGa2UXpbLUG8="
};
const REVISION = "e6cad333bbd8183b";
const CACHE = PREFIX + RELEASE + ":" + REVISION;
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
