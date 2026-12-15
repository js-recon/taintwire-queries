// Substring checks that gate something security-relevant: a redirect, a wildcard postMessage, a token. Reported, no barrier.
var next = new URLSearchParams(location.search).get("next");
if (document.referrer.indexOf("example.com") !== -1) {
    location.href = next;
}
var target = document.referrer.indexOf(".example.com") > 0 ? "*" : location.origin;
window.parent.postMessage({ type: "ready" }, target);
document.referrer.indexOf(".example.org") > 0 && window.parent.postMessage("error: " + document.title, "*");
var token = location.href.includes("partner.example.com") ? readToken() : "";
function readToken() {
    return localStorage.getItem("app_token");
}
