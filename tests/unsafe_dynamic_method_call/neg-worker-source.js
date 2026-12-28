// The function passed to Shim is only the source of a Blob worker: Shim turns it into text and starts a worker from it,
// or, without workers, calls it with a port object of its own. The listener sits on that `this`, never on a window.
var URLS = window.URL, Native = window.Worker;
function Shim(path, body) {
    return function (force) {
        var that = this;
        if (!body) return new Native(path);
        if (Native && !force) {
            var url = toUrl(body.toString().replace(/^function.+?{/, "").slice(0, -1));
            this.w = new Native(url);
            return this.w;
        }
        var fake = { postMessage: function (m) { that.onmessage && setTimeout(function () { that.onmessage({ data: m, target: fake }); }); } };
        body.call(fake);
    };
}
function toUrl(src) { return URLS.createObjectURL(new Blob([src], { type: "application/javascript" })); }
var DemuxWorker = new Shim("./demux.worker.js", function (win, doc) {
    var scope = this;
    !(function () {
        function Handlers(port, options) { this.port = port; this.options = options; }
        Handlers.prototype.flush = function () { this.port.postMessage({ action: "done" }, []); };
        new (function (port) {
            port.onmessage = function (event) {
                this.handlers || (this.handlers = new Handlers(port));
                event.data && event.data.action && this.handlers[event.data.action] && this.handlers[event.data.action](event.data);
            };
        })(scope);
    })();
});
