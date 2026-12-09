/* Local-first storage with timestamped IndexedDB mirror. */
(function () {
  "use strict";
  var key = "boardready2027-v1",
    db = null,
    last = 0,
    queue = Promise.resolve(),
    localOK = false;
  function parse(raw) {
    try {
      var x = JSON.parse(raw || "null");
      return x && typeof x === "object" && !Array.isArray(x) ? x : null;
    } catch (e) {
      return null;
    }
  }
  function stamp(x) {
    return x && Number.isFinite(x._savedAt) ? x._savedAt : 0;
  }
  function openDB() {
    return new Promise(function (resolve) {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      var done = false,
        req,
        t = setTimeout(function () {
          done = true;
          resolve(null);
        }, 1800);
      function finish(v) {
        if (done) {
          if (v) v.close();
          return;
        }
        done = true;
        clearTimeout(t);
        resolve(v);
      }
      try {
        req = indexedDB.open(
          "BoardReady-progress:" + new URL("./", location.href).pathname,
          1,
        );
        req.onupgradeneeded = function () {
          if (!req.result.objectStoreNames.contains("snapshots"))
            req.result.createObjectStore("snapshots");
        };
        req.onsuccess = function () {
          finish(req.result);
        };
        req.onerror = req.onblocked = function () {
          finish(null);
        };
      } catch (e) {
        finish(null);
      }
    });
  }
  function readDB() {
    return new Promise(function (resolve) {
      if (!db) {
        resolve(null);
        return;
      }
      var done = false,
        t = setTimeout(function () {
          done = true;
          resolve(null);
        }, 1500);
      function finish(x) {
        if (done) return;
        done = true;
        clearTimeout(t);
        resolve(x);
      }
      try {
        var r = db
          .transaction("snapshots", "readonly")
          .objectStore("snapshots")
          .get(key);
        r.onsuccess = function () {
          finish(parse(r.result));
        };
        r.onerror = function () {
          finish(null);
        };
      } catch (e) {
        finish(null);
      }
    });
  }
  function writeDB(raw) {
    return new Promise(function (resolve) {
      if (!db) {
        resolve(false);
        return;
      }
      try {
        var tx = db.transaction("snapshots", "readwrite");
        tx.oncomplete = function () {
          resolve(true);
        };
        tx.onabort = tx.onerror = function () {
          resolve(false);
        };
        var store = tx.objectStore("snapshots"),
          r = store.get(key);
        r.onsuccess = function () {
          if (stamp(parse(raw)) >= stamp(parse(r.result))) store.put(raw, key);
        };
      } catch (e) {
        resolve(false);
      }
    });
  }
  var api = {
    initial: {},
    available: false,
    save: function (state, callback) {
      last = Math.max(Date.now(), last + 1, stamp(state) + 1);
      state._savedAt = last;
      var raw = JSON.stringify(state),
        written = false,
        revision = last;
      try {
        localStorage.setItem(key, raw);
        written = true;
      } catch (e) {}
      localOK = written;
      api.available = written;
      if (db) {
        queue = queue
          .then(function () {
            return writeDB(raw);
          })
          .then(
            function (ok) {
              if (revision === last) {
                api.available = localOK || ok;
                if (callback) callback(api.available);
              }
              return true;
            },
            function () {
              return false;
            },
          );
      }
      return written;
    },
  };
  api.ready = (async function () {
    var local = null;
    try {
      local = parse(localStorage.getItem(key));
      localStorage.setItem(key + "-probe", "1");
      localStorage.removeItem(key + "-probe");
      localOK = true;
    } catch (e) {}
    db = await openDB();
    if (db)
      db.onversionchange = function () {
        db.close();
        db = null;
      };
    var mirror = await readDB();
    api.initial = stamp(mirror) > stamp(local) ? mirror : local || mirror || {};
    last = stamp(api.initial);
    api.available = localOK || !!db;
  })();
  window.BRStorage = api;
})();
