// An SVG sprite polyfill fetches each <use> element's sprite file and parses it: the xhr reaches the reader through
// an IIFE parameter. Reported with a barrier.
var cache = {};
var uses = document.getElementsByTagName("use");
for (var i = 0; i < uses.length; i++) {
    var base = (uses[i].getAttribute("href") || "").split("#")[0];
    if (base && !cache[base]) {
        var xhr = new XMLHttpRequest();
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
