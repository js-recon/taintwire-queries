// A wasm database worker starts its helper worker from a bundled file next to itself.
const helper = new Worker(new URL("" + new URL("db-async-proxy.js", self.location.href).href, self.location.href));
helper.postMessage({ type: "init" });
