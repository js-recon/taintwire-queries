// The same .load(url) implementation, called with a URL: reported.
var fn = {};
fn.load = function (url, params, done) {
    var self = this;
    var xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.onload = function () { self.html(xhr.responseText); };
    xhr.send();
};
$("#panel").load("/fragments/panel.html");
