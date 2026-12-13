// Query-string parser with a branch for "k" without "=": both branches write one level into a fresh {}.
var params = (function (e) {
    if ("" == e) return {};
    for (var t = {}, n = 0; n < e.length; ++n) {
        var i = e[n].split("=", 2);
        1 == i.length ? (t[i[0]] = "") : (t[i[0]] = decodeURIComponent(i[1].replace(/\+/g, " ")));
    }
    return t;
})(window.location.search.substr(1).split("&"));
function pick(t, n) {
    for (var i = 0; i < n.length; i++) t = t[n[i]];
    return t;
}
