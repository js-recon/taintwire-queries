// Login: a one-time code from the URL is marked as seen in a module-level {} (u[code] = true) and sent to the
// provider's own API. A flat write; another function reuses the name u for a cursor walk.
var u = {};
function params(href) {
    var o = {};
    (href.split("?")[1] || "").split("&").forEach(function (p) {
        var kv = p.split("=");
        o[kv[0]] = kv[1];
    });
    return o;
}
function login(done, n) {
    if (u[n]) return void done();
    u[n] = !0;
    notify({ code: n });
}
var e = params(document.location.href);
"login" === e.action && e.code && login(function () {}, e.code);
function walk(u, p) {
    for (var i = 0; i < p.length; i++) u = u[p[i]];
    return u;
}
