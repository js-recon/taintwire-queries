// Notify the parent by postMessage; the URL-redirect fallback only runs where postMessage doesn't exist.
var msg = JSON.stringify({ source: "prefs", message: "loading" });
if (window.parent && window.postMessage) window.parent.postMessage(msg, "*");
else {
    var m = window.location.search.match(/url=([^&]+)/);
    if (m) window.parent.location = decodeURIComponent(m[1]) + "#" + msg;
}
