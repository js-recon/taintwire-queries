// The view id reassigned inside the expression that builds the pattern from it: the URL (or referrer) is only the
// exec() subject. Reported, with the self-match as a barrier.
function pageUrl() {
    return inFrame() ? document.referrer : String(window.location);
}
function readViewId(b) {
    var p;
    (p = b.view_id) ||
        ((p = "_view_id".replace(/[\[\]]/g, "\\$&")),
        (p = (p = new RegExp("[?&]" + p + "(=([^&#]*)|&|#|$)").exec(pageUrl())) && p[2] ? decodeURIComponent(p[2].replace(/\+/g, " ")) : ""));
    return p || null;
}
readViewId({});
