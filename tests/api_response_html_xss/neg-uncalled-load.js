// A bundled jQuery-style .load(url) implementation that nothing in the app calls with a URL.
var fn = {};
fn.load = function (url, params, done) {
    var self = this;
    var xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.onload = function () { self.html(xhr.responseText); };
    xhr.send();
};
$(window).load(function () { console.log("ready"); });
