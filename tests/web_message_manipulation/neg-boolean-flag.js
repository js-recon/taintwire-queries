// A heatmap widget tells its opener whether a URL flag is set: the posted value is a boolean, which carries no attacker text.
var legacy = false;
var siteId;
function start(id, origins) {
    siteId = id;
    legacy = window.location.search.indexOf("classic=1") !== -1 ? true : false;
    postInit(origins);
}
function postInit(origins) {
    for (const o of origins) {
        window.opener.postMessage({ message: "widget_init", siteId: siteId, legacy: legacy }, o);
    }
}
start(42, ["https://app.example.com"]);
