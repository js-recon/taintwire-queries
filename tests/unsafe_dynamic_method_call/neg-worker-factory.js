// A search index that runs in a Worker made by a factory, and resolves its callbacks by id.
function createWorker(inline, path) {
    var w;
    try {
        w = inline ? new Worker(URL.createObjectURL(new Blob(["onmessage=" + inline]))) : new Worker(path);
    } catch (e) {}
    return w;
}
function Index(options) {
    var self = this;
    this.callbacks = {};
    this.worker = createWorker(options.inline, options.path);
    this.worker.onmessage = function (e) {
        e = e.data;
        self.callbacks[e.id](e.msg);
        delete self.callbacks[e.id];
    };
    this.worker.postMessage({ task: "init" });
}
new Index({ path: "/search-worker.js" });
