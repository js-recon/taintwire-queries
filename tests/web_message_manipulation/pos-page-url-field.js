// An embed tells its parent its height and its URL: the page URL in a url field. Reported with a barrier.
function resize() {
    window.parent.postMessage({ type: "resize", scrollHeight: document.body.scrollHeight, url: window.location.href }, "*");
}
resize();
