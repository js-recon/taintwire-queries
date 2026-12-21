// The same helper with a URL taken from the fragment: reported, no barrier.
function request(options) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", options.url);
    xhr.onload = function () {
        options.onload(xhr);
    };
    xhr.send();
}
request({
    url: location.hash.slice(1),
    onload: function (e) {
        eval(e.responseText);
    },
});
