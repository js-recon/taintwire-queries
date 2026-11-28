// A minified router passed as t: t.match(path) is the router's own match, not String.prototype.match.
function resolveRoute(t) {
    var path = getLocation(t.options.base, t.options.mode);
    return t.match(path);
}
function getLocation(base, mode) {
    var p = decodeURI(window.location.pathname);
    return (p + window.location.search + window.location.hash) || "/";
}
resolveRoute(app.router);
