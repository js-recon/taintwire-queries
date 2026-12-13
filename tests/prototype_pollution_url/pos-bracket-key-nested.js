// Bracket keys from the query ("__proto__[x]=1"): o[k1][k2] = v, k1 and k2 both from the URL.
var o = {};
location.search
    .slice(1)
    .split("&")
    .forEach(function (p) {
        var kv = p.split("="),
            m = /^([^\[]+)\[([^\]]+)\]$/.exec(decodeURIComponent(kv[0]));
        if (m) {
            o[m[1]] = o[m[1]] || {};
            o[m[1]][m[2]] = decodeURIComponent(kv[1]);
        }
    });
