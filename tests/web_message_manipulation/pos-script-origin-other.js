// Not the script's own URL: an export built from a query parameter, or one that can be "*", picks any target.
(() => {
    var modules = {
        101: (e, t, n) => {
            n.d(t, { target: () => a, any: () => b });
            var p = new URLSearchParams(location.search).get("frame"),
                a = new URL(p).origin,
                o = document.currentScript,
                b = o ? new URL(o.src).origin : "*";
        },
        202: (e, t, n) => {
            var cfg = n(101);
            window.parent.postMessage({ path: window.location.href }, cfg.target);
            window.parent.postMessage({ path: window.location.href }, cfg.any);
        },
    };
    var cache = {};
    function n(id) {
        var c = cache[id];
        if (c !== undefined) return c.exports;
        var m = (cache[id] = { exports: {} });
        modules[id](m, m.exports, n);
        return m.exports;
    }
    n.d = (e, t) => {
        for (var k in t) n.o(t, k) && !n.o(e, k) && Object.defineProperty(e, k, { enumerable: !0, get: t[k] });
    };
    n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
    n(202);
})();
