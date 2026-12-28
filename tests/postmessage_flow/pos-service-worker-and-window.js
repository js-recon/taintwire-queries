// One handler for the messages of the page's service worker and of any window: the window listener still reports.
function onMessage(e) {
    var msg = JSON.parse(e.data);
    msg.url && (window.location = msg.url);
}
navigator.serviceWorker.addEventListener("message", onMessage);
window.addEventListener("message", onMessage);
