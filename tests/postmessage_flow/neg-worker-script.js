// A worker script: the message listener runs in the worker and answers with a one-argument postMessage.
self.addEventListener("message", function (e) {
    var msg = e.data;
    document.title = msg.title;
    eval(msg.code);
    postMessage({ id: msg.id, ok: true });
});
