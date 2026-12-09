const fs = require("fs"),
  vm = require("vm"),
  assert = require("assert");
const root = require("path").resolve(__dirname, ".."),
  scope = "https://example.invalid/boardready/",
  script = fs.readFileSync(root + "/sw.js", "utf8");
const stores = new Map();
let online = true,
  claimed = 0,
  fetches = 0;
const caches = {
  keys: async () => [...stores.keys()],
  delete: async (k) => stores.delete(k),
  open: async (key) => {
    if (!stores.has(key)) stores.set(key, new Map());
    const m = stores.get(key);
    return {
      addAll: async (rs) => {
        if (!online) throw Error("offline");
        for (const r of rs) {
          let url = new URL(r.url);
          let path = root + url.pathname.slice("/boardready".length);
          assert(fs.existsSync(path), path);
          m.set(r.url, fs.readFileSync(path, "utf8"));
        }
      },
      match: async (u) => m.get(typeof u === "string" ? u : u.url),
    };
  },
};
function worker(src) {
  const events = {};
  const ctx = {
    URL,
    Request,
    caches,
    fetch: async () => {
      fetches++;
      if (!online) throw Error("offline");
      return "network";
    },
    self: {
      registration: { scope },
      location: { origin: "https://example.invalid" },
      clients: { claim: async () => claimed++ },
      addEventListener: (name, fn) => (events[name] = fn),
    },
  };
  vm.runInNewContext(src, ctx);
  return events;
}
async function event(e, kind, props = {}) {
  let work;
  e[kind]({
    ...props,
    waitUntil: (p) => (work = p),
    respondWith: (p) => (work = p),
  });
  return work;
}
(async () => {
  let a = worker(script);
  await event(a, "install");
  await event(a, "activate");
  assert.equal(stores.size, 1);
  assert.equal(claimed, 1);
  let response;
  await event(a, "message", {
    data: { type: "CHECK_OFFLINE" },
    ports: [{ postMessage: (x) => (response = x) }],
  });
  assert(response.ready);
  online = false;
  let html = await event(a, "fetch", {
    request: { url: scope, method: "GET", mode: "navigate" },
  });
  assert(html.includes("BoardReady"));
  let data = await event(a, "fetch", {
    request: { url: scope + "data/content.js", method: "GET", mode: "cors" },
  });
  assert(data.includes("BOARDREADY_DATA"));
  assert.equal(fetches, 0);
  assert.equal(
    await event(a, "fetch", {
      request: {
        url: "https://external.invalid/",
        method: "GET",
        mode: "navigate",
      },
    }),
    undefined,
  );
  console.log(
    "PASS simulated service-worker precache, ready check, offline navigation/data, external bypass",
  );
  online = true;
  const b = worker(script.replace("RELEASE='1.4.6'", "RELEASE='1.4.7-test'"));
  await event(b, "install");
  assert.equal(stores.size, 2);
  await event(b, "activate");
  assert.equal(stores.size, 1);
  assert([...stores.keys()][0].includes("1.4.7-test"));
  console.log(
    "PASS simulated versioned install, old cache retained until activation, scoped cleanup",
  );
  let store = [...stores.values()][0];
  store.delete(scope + "data/content.js");
  await event(b, "message", {
    data: { type: "CHECK_OFFLINE" },
    ports: [{ postMessage: (x) => (response = x) }],
  });
  assert(!response.ready);
  console.log("PASS simulated missing cache detection");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
