// Query-string parser: split "k=v" pairs into a fresh {} with one flat write (o[k] = v). "__proto__=x" only sets the
// object's own __proto__ to a string, which is ignored. Another function reuses the name e for a cursor walk.
var parseQuery = function () {
    return (function (t) {
        if ("" == t) return {};
        for (var e = {}, n = 0; n < t.length; ++n) {
            var r = t[n].split("=");
            2 == r.length && (e[r[0]] = decodeURIComponent(r[1].replace(/\+/g, " ")));
        }
        return e;
    })(window.location.search.slice(1).split("&"));
};
function get(e, t) {
    for (var n = 0; n < t.length; n++) e = e[t[n]];
    return e;
}
