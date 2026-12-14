// A toolbar sends the page path to its own frame. The target origin is a webpack module export (a getter), and that
// export is new URL(document.currentScript.src).origin: the origin the toolbar script was loaded from.
(() => {
    var modules = {
        101: (e, t, n) => {
            n.d(t, { toolbarOrigin: () => a });
            var o = document.currentScript,
                i = null == o ? void 0 : o.src,
                a = i ? new URL(i).origin : "";
        },
        202: (e, t, n) => {
            var cfg = n(101);
            var frame = document.createElement("iframe");
            frame.src = new URL("/toolbar/frame.html", cfg.toolbarOrigin).href;
            frame.contentWindow.postMessage({ type: "page", path: window.location.href.replace(window.location.origin, "") }, cfg.toolbarOrigin);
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
