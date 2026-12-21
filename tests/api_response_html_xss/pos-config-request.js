// A widget keeps its vendor's API host in a config object that nothing overwrites, and puts a counter from the vote
// response into the page. Reported with a barrier (a vendor host named in a config object of this file).
var settings = { api: "https://api.vendor.example", theme: "light" };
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
