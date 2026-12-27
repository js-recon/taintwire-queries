// The own-key check sits in a wrapper with a minified name.
var icons = { star: { width: 14 }, heart: { width: 16 } };
var p = function (o, k) { return {}.hasOwnProperty.call(o, k); };
function icon(name) {
    name = name.replace(/^icon-/, "");
    p(icons, name) || (name = "default");
    return '<svg class="icon icon-' + name + '"></svg>';
}
document.getElementById("b").innerHTML = icon(location.hash.slice(1));
