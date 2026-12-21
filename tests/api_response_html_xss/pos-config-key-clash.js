// Two config objects in one file use the same key: one names a vendor script, the other the app's own API. A read of
// that key can't be told apart by name, so the response is reported with no barrier.
var vendor = { source: "https://cdn.vendor.example/widget.js" };
var app = { source: "/api/messages" };
async function showMessages() {
    const res = await fetch(app.source);
    document.getElementById("messages").innerHTML = await res.text();
}
showMessages();
