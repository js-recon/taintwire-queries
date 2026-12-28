// The parsed object goes into a compiled object spread, which reads its inputs from `arguments`, and from there into an
// ad that is written as HTML. No parameter of the helper holds it, so the object looks unused after the call.
// Reported, no barrier.
function assign(target) {
    for (var i = 1; i < arguments.length; i++) for (var key in arguments[i]) target[key] = arguments[i][key];
    return target;
}
var preview = new URLSearchParams(location.search).get("ad_preview");
if (preview) {
    var ad = assign({}, { title: "" }, JSON.parse(preview));
    document.getElementById("ad").innerHTML = "<b>" + ad.title + "</b>";
}
