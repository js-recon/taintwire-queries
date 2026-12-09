// A flat write into a fresh {}; another function reuses the name r for a cursor walk on its own object.
function getParams() {
    for (var e, t = /[?&]([^&=]+)=([^&=]+)/g, r = {}; null != (e = t.exec(location.search)); ) r[e[1]] = e[2];
    return r;
}
function walk(o, path) {
    var r = o;
    for (var i = 0; i < path.length; i++) r = r[path[i]];
    return r;
}
