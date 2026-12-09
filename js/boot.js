(function () {
  "use strict";
  function loadScript(path) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = path;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  function fail() {
    var el = document.getElementById("loading");
    if (el)
      el.textContent =
        "BoardReady could not open. Connect to the internet and reload this page in Safari or Chrome.";
  }
  if (!window.BOARDREADY_DATA) {
    fail();
    return;
  }
  Promise.resolve(window.BRStorage && window.BRStorage.ready)
    .then(function () {
      return loadScript("./js/app.js");
    })
    .then(function () {
      return loadScript("./js/pwa.js");
    })
    .catch(fail);
})();
