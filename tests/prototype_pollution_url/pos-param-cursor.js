// lodash-set style walk on a parameter
function set(o, path, v) {
    var k = path.split(".");
    for (var i = 0; i < k.length - 1; i++) o = o[k[i]];
    o[k[k.length - 1]] = v;
}
set({}, location.hash.slice(1), 1);
