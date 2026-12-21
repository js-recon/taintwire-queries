// A tracking beacon in a CommonJS-style bundle: a helper module returns the collector URL, whose host an optional global
// config may set. The value only becomes the src of an Image, which loads an image; no script runs and nothing navigates.
(() => {
    var modules = [
        function (e, t, n) {
            e.exports = function () {
                var p = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "/t?",
                    host = "//collect.example.com";
                return (window.TRACKER && window.TRACKER.config.server && (host = window.TRACKER.config.server), host + p);
            };
        },
        function (e, t, n) {
            var o = n(0);
            e.exports = {
                push: function (data, path) {
                    var name = "beacon_" + Math.random(),
                        img = (window[name] = new Image());
                    var s = o(path);
                    img.src = s + data;
                },
            };
        },
        function (e, t, n) {
            var b = n(1);
            b.push("e=load", "/a?");
            b.push("e=click");
        },
    ];
    var cache = {};
    function n(id) { if (cache[id]) return cache[id].exports; var m = (cache[id] = { exports: {} }); modules[id](m, m.exports, n); return m.exports; }
    n(2);
})();
