// An ad loader fetches its helper script from its own host through a request helper and runs it: reported with a
// barrier (a vendor host and a script file, and no URL, window.name or message value reaches the URL).
function request(options) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", options.url);
    xhr.onload = function () {
        options.onload(xhr);
    };
    xhr.send();
}
request({
    url: "https://ads.example/helper.js",
    onload: function (e) {
        e.readyState === XMLHttpRequest.DONE && 200 === e.status ? eval(e.responseText) : null;
    },
});
