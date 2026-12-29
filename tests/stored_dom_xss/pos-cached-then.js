// The same with a key that is built at both calls and a value wrapped as JSON in a .then() callback, and with await and a fixed key.
function loadSheet(url, id) {
    const box = document.createElement("div");
    const kept = localStorage.getItem(`cache-${id}`);
    if (kept) box.innerHTML = JSON.parse(kept).content;
    load(url).then((text) => {
        localStorage.setItem(`cache-${id}`, JSON.stringify({ content: text }));
    });
}
loadSheet("/a.svg", "sheet");
async function banner(url) {
    const slot = document.getElementById("banner");
    slot.innerHTML = localStorage.getItem("banner");
    const text = await load(url);
    localStorage.setItem("banner", text);
}
banner("/b.html");
