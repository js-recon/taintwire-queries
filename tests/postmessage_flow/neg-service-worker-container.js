// The page listens to its own service worker: only that worker can post to navigator.serviceWorker, no other window.
window.navigator &&
    window.navigator.serviceWorker &&
    window.navigator.serviceWorker.addEventListener("message", function (e) {
        var msg = JSON.parse(e.data);
        msg.url && (window.location = msg.url);
    });
navigator.serviceWorker.onmessage = (e) => {
    document.querySelector("#news").innerHTML = e.data.html;
};
