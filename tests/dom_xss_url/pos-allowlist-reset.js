// an icon name from the URL, reset to a fixed default unless it is a key of a fixed table, then written into SVG
// markup: reported, with the reset named
var icons = { star: { width: 14 }, heart: { width: 16 } };
function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function icon(name) {
    name = name.replace(/^octicon-/, "");
    has(icons, name) || (name = "mark-github");
    return '<svg class="octicon octicon-' + name + '"></svg>';
}
document.getElementById("b").innerHTML = icon(location.hash.slice(1));
