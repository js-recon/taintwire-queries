// The script origin or, without a current script, window.name: the target is not pinned.
(() => {
    var modules = {
        101: (e, t, n) => {
            n.d(t, { any: () => b });
            var o = document.currentScript,
                other = window.name,
                b = o ? new URL(o.src).origin : other;
        },
        202: (e, t, n) => {
            var cfg = n(101);
            window.parent.postMessage({ path: location.hash }, cfg.any);
        },
    };
    var cache = {};
    function n(id) { var c = cache[id]; if (c !== undefined) return c.exports; var m = (cache[id] = { exports: {} }); modules[id](m, m.exports, n); return m.exports; }
    n.d = (e, t) => { for (var k in t) n.o(t, k) && !n.o(e, k) && Object.defineProperty(e, k, { enumerable: !0, get: t[k] }); };
    n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
    n(202);
})();
