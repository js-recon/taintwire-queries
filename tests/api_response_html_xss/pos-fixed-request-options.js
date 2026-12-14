// An ad loader fetches its helper script from a configured URL through a request helper and runs it: reported with
// a barrier, since no URL, window.name or message value reaches the URL.
function request(options) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", options.url);
    xhr.onload = function () {
        options.onload(xhr);
    };
    xhr.send();
}
var config = { helperUrl: "https://ads.example/helper.js" };
request({
    url: config.helperUrl,
    onload: function (e) {
        e.readyState === XMLHttpRequest.DONE && 200 === e.status ? eval(e.responseText) : null;
    },
});
