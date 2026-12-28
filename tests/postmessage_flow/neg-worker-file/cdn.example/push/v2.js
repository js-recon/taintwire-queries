// Loaded by the service worker with importScripts, and names no page object.
self.addEventListener("message", function (e) {
    eval(e.data.config);
});
