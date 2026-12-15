// A query parameter relayed in a url field: attacker text reaches the receiver. Reported, no barrier.
var next = new URLSearchParams(location.search).get("next");
window.parent.postMessage({ type: "navigate", url: next }, "*");
