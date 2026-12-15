// An embed tells its own app frame its height and its URL: the page URL in a url field, posted to a fixed origin.
// Reported with a barrier.
function resize(frame) {
    frame.contentWindow.postMessage({ type: "resize", scrollHeight: document.body.scrollHeight, url: window.location.href }, "https://widget.example.com");
}
resize(document.getElementById("widget"));
