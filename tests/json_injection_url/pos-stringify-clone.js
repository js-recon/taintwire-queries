// A logger normalizes what it records with a JSON round trip; here it records the current route.
function normalize(input, depth) {
    try {
        return JSON.parse(JSON.stringify(input, function (key, value) { return depth > 0 ? value : "[deep]"; }));
    } catch (e) {
        return "**non-serializable**";
    }
}
function currentRoute() {
    return (location.pathname || "/") + location.search + location.hash;
}
var route = currentRoute();
console.log(normalize(route, 3));
