// The allowlist test is inverted: every origin except the allowed ones reaches the handler.
window.addEventListener("message", function (e) {
    if (!["https://app.example.com", "https://cdn.example.com"].includes(e.origin)) {
        if (e.data.type === "render") document.getElementById("out").innerHTML = e.data.html;
    }
});
