// No note: a second place stores a value from the URL under the key, and in the second function the loaded text goes under another key.
async function banner(url) {
    document.getElementById("banner").innerHTML = localStorage.getItem("banner");
    const text = await load(url);
    localStorage.setItem("banner", text);
}
localStorage.setItem("banner", new URLSearchParams(location.search).get("banner"));
async function footer(url, id) {
    document.getElementById("footer").innerHTML = localStorage.getItem("footer-" + id);
    const text = await load(url);
    localStorage.setItem("footer-" + url, text);
}
banner("/b.html");
footer("/f.html", "main");
