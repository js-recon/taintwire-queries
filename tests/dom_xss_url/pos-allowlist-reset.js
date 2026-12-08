// an icon name from the URL, reset to a fixed default unless it is a key of a fixed table, then written into SVG
// markup: reported, with the reset named
var icons = { star: { width: 14 }, heart: { width: 16 } };
function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function icon(name) {
    name = name.replace(/^icon-/, "");
    has(icons, name) || (name = "default");
    return '<svg class="icon icon-' + name + '"></svg>';
}
document.getElementById("b").innerHTML = icon(location.hash.slice(1));
