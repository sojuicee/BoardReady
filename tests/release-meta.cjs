const assert = require("node:assert/strict");
const vm = require("node:vm");

// Read the real worker constants, not a particular source-code style.
function readMetadata(source) {
  const context = {
    URL,
    self: {
      registration: { scope: "https://example.invalid/BoardReady/" },
      addEventListener() {},
    },
  };
  const metadata = vm.runInNewContext(
    source + "\n;({ release: RELEASE, assets: ASSETS, revision: REVISION })",
    context,
    { timeout: 2000 },
  );
  assert.match(metadata.release, /^\d+\.\d+\.\d+$/);
  assert(metadata.assets && typeof metadata.assets === "object");
  return metadata;
}

function withTestRelease(source, release) {
  const pattern = /\bconst\s+RELEASE\s*=\s*(["'])([^"']+)\1/;
  assert(
    pattern.test(source),
    "Cannot locate RELEASE declaration for update simulation",
  );
  return source.replace(pattern, `const RELEASE = ${JSON.stringify(release)}`);
}

module.exports = { readMetadata, withTestRelease };
