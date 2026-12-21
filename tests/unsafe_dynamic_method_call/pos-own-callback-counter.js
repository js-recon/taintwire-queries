// A message channel library: requests carry an id from a counter that starts at a random number, and a reply
// without a method resolves the pending request stored under its id. Reported with a barrier.
var Channel = (function () {
    var nextId = Math.floor(1000001 * Math.random()),
        pending = {};
    window.addEventListener("message", function (e) {
        var m = JSON.parse(e.data);
        var id = m.id,
            origin = e.origin;
        if ("string" != typeof m.method) void 0 !== id && pending[id] && pending[id](origin, m.result);
    });
    return {
        call: function (target, method, cb) {
            pending[nextId] = cb;
            target.postMessage(JSON.stringify({ id: nextId, method: method }), "*");
            nextId++;
        },
    };
})();
