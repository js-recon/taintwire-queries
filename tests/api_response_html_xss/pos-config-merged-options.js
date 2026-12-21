// A widget merges the page's options over its defaults, whose API entry names the vendor's host, and puts a counter
// from the response into the page. The page calls init(id, options) from outside the bundle, so nothing here shows
// whether those options can replace the host: a config object that something merges into gets no barrier, and the
// response is reported.
var settings;
window.init = function (id, options) {
    settings = withDefaults(options, id);
};
function withDefaults(given, id) {
    var defaults = { api: "https://api.vendor.example", element_id: id, theme: "" };
    for (var key in given) {
        if (typeof given[key] != "object") defaults[key] = given[key];
    }
    return defaults;
}
function like(id) {
    var url = settings.api + "/likes?item=" + id + "&theme=" + settings.theme;
    var xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.onload = function () {
        var data = JSON.parse(xhr.responseText);
        document.getElementById("likes-" + id).innerHTML = data.count;
    };
    xhr.send();
}
document.addEventListener("click", function (e) {
    like(e.target.id);
});
