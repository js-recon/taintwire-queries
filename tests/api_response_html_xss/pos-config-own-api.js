// The app's endpoints sit in a config object next to a vendor script URL. The comments entry is the app's own API, so
// its response is the stored XSS case: reported with no barrier.
var config = { commentsApi: "/api/comments", widgetJs: "https://cdn.vendor.example/widget.js" };
async function showComments() {
    const res = await fetch(config.commentsApi);
    document.getElementById("comments").innerHTML = await res.text();
}
showComments();
