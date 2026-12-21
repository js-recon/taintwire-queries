// A loader like the SVG sprite polyfill, run over the page's <a> elements: a link href is not a sprite reference
// (user content can hold links), so the response is reported with no barrier.
var cache = {};
var ns = "http://www.w3.org/1999/xlink";
function load() {
    var base, hash, parts, href, uses, i, xhr;
    for (uses = document.getElementsByTagName("a"), i = 0; i < uses.length; i += 1) {
        base = (parts = (href = uses[i].getAttribute("href") || uses[i].getAttributeNS(ns, "href") || uses[i].getAttribute("xlink:href")) && href.split ? href.split("#") : ["", ""])[0];
        hash = parts[1];
        if (base.length && cache[base] === undefined) {
            xhr = new XMLHttpRequest();
            cache[base] = xhr;
            xhr.onload = (function (req) {
                return function () {
                    var holder = document.createElement("x");
                    holder.innerHTML = req.responseText;
                    document.body.insertBefore(holder.firstChild, document.body.firstChild);
                };
            })(xhr);
            xhr.open("GET", base);
            xhr.send();
        }
    }
    uses = "";
}
window.addEventListener("load", load);
