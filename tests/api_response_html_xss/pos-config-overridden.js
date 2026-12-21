// A widget merges its options over defaults that name the vendor's API host. The bundle starts it with options parsed
// from the page URL fragment, which can replace the host: reported with no barrier.
var settings;
function init(id, options) {
    settings = withDefaults(options, id);
}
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
init("box", JSON.parse(location.hash.slice(1)));
document.addEventListener("click", function (e) {
    like(e.target.id);
});
