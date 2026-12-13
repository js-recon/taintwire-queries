// Loop over a split key path ("a.b.c" or "__proto__.x") that creates the intermediates, then writes the last key:
// setPath({}, "__proto__.x", v) writes Object.prototype.x.
function setPath(obj, path, v) {
    var keys = path.split("."),
        cur = obj;
    for (var i = 0; i < keys.length - 1; i++) {
        if (!cur[keys[i]]) cur[keys[i]] = {};
        cur = cur[keys[i]];
    }
    cur[keys[keys.length - 1]] = v;
}
setPath({}, decodeURIComponent(location.hash.slice(1)), 1);
