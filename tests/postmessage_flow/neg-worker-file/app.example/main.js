// The page starts a worker script of its own host, and registers a service worker.
const cacheWorker = new Worker("/cache-worker.js");
cacheWorker.postMessage({ type: "warm", code: "1" });
navigator.serviceWorker.register("/sw.js");
