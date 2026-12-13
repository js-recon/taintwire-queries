// The pattern variable outlives the handler: the next event compiles the previous match (a URL value). Reported,
// with no barrier.
var key = "page";
window.addEventListener("hashchange", function () {
    key = new RegExp("[?&]" + key + "=([^&#]*)").exec(location.hash);
});
