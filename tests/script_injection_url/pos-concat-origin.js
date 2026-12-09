var v = new URLSearchParams(location.search).get("ver");
if (v) {
    var s = document.createElement("script");
    s.src = "https://cdn.example.com/x/".concat(v, "/app.js?ts=").concat(Date.now());
    document.head.appendChild(s);
}
