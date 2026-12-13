// A negated allowlist test that exits early is a real check.
window.addEventListener("message", function (e) {
    if (!["https://app.example.com"].includes(e.origin)) return;
    document.getElementById("out").innerHTML = e.data.html;
});
window.addEventListener("message", function (e) {
    if (!["https://app.example.com"].includes(e.origin)) { return; }
    document.getElementById("out").innerHTML = e.data.html;
});
