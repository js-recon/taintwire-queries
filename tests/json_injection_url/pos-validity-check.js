// A debug panel checks that its query parameter holds valid JSON before it opens, and a widget loader checks a
// fragment value the same way: the parsed value is only tested or dropped. Reported with a barrier.
var params = new URLSearchParams(window.location.search),
    d = params.get("panel_state");
if (d && JSON.parse(window.atob(d))) {
    openPanel();
}
function checkModule() {
    var val = decodeURIComponent(location.hash.slice(1));
    try {
        JSON.parse(val);
    } catch (e) {
        console.error("invalid module config");
    }
}
function openPanel() {}
checkModule();
