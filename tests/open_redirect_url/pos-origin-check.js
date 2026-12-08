// a login popup listener that acts only on messages from a fixed origin (read into a variable first), then navigates
// to a URL parameter: reported, with the origin test named as message-auth and the message-code test as a gate
window.addEventListener("message", function (t) {
    var e = t.origin, n = t.data;
    if ("https://account.example.com" === e) {
        if (n.code === "ALREADY_LOGIN") location.href = new URLSearchParams(location.search).get("cb");
    }
});
