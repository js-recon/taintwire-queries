// an icon name from the URL, reset to a default unless it contains a fixed word, then written into markup:
// reported, and the reset is not a barrier ("star<img src=x onerror=...>" contains "star")
function icon(name) {
    name.indexOf("star") > -1 || (name = "default");
    return '<svg class="icon icon-' + name + '"></svg>';
}
document.getElementById("b").innerHTML = icon(location.hash.slice(1));
