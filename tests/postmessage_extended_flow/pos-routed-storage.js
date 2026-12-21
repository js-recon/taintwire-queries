// A permanent listener that routes on a literal message type and stores the payload: reported, no one-shot row.
window.addEventListener("message", function (e) {
    if (!e.data) return;
    if (e.data.type === "records_updated") localStorage.setItem("records", JSON.stringify(e.data.records));
});
