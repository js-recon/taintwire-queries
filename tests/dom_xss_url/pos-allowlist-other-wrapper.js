// The wrapper checks something else than an own key, so any name can pass.
var icons = { star: { width: 14 }, heart: { width: 16 } };
var p = function (o, k) { return k.length > 2 || {}.hasOwnProperty.call(o, k); };
function icon(name) {
    name = name.replace(/^icon-/, "");
    p(icons, name) || (name = "default");
    return '<svg class="icon icon-' + name + '"></svg>';
}
document.getElementById("b").innerHTML = icon(location.hash.slice(1));
// This one checks a part of the name only.
var q = function (o, k) { return {}.hasOwnProperty.call(o, k.split(" ")[0]); };
function icon2(name) {
    name = name.replace(/^icon-/, "");
    q(icons, name) || (name = "default");
    return '<svg class="icon icon-' + name + '"></svg>';
}
document.getElementById("c").innerHTML = icon2(location.hash.slice(1));
