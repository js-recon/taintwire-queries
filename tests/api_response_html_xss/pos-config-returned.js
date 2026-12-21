// A helper returns the defaults object, whose API entry names the vendor's host, and options from the page URL
// fragment are copied into it. The object leaves the variable that holds it, so the response is reported with no
// barrier.
function defaults() {
    var d = { api: "https://api.vendor.example", theme: "" };
    return d;
}
var settings = defaults();
var given = JSON.parse(location.hash.slice(1));
for (var key in given) settings[key] = given[key];
function like(id) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", settings.api + "/likes?item=" + id);
    xhr.onload = function () {
        document.getElementById("likes-" + id).innerHTML = JSON.parse(xhr.responseText).count;
    };
    xhr.send();
}
document.addEventListener("click", function (e) {
    like(e.target.id);
});
