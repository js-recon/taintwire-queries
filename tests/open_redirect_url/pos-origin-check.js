// a login popup listener that acts only on messages from a fixed origin (read into a variable first), then navigates
// to a URL parameter: reported, with both guards as gates and the origin read as message-auth
window.addEventListener("message", function (t) {
    var e = t.origin, n = t.data;
    if ("https://account.example.com" === e) {
        if (n.code === "ALREADY_LOGIN") location.href = new URLSearchParams(location.search).get("cb");
    }
});
