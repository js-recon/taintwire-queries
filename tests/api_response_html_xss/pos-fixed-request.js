// A vendor embed: the request goes to a fixed API with the configured video URL, and the response's embed markup is
// inserted. No URL, window.name or message value reaches the request URL: reported with a barrier.
function embed(videoUrl, element) {
    var url = "https://media.example/oembed?format=json&url=" + encodeURIComponent(videoUrl);
    var xhr = new XMLHttpRequest();
    xhr.open("GET", url, true);
    xhr.onload = function () {
        var data = JSON.parse(xhr.responseText);
        var div = document.createElement("div");
        div.innerHTML = data.html;
        element.appendChild(div.firstChild);
    };
    xhr.send();
}
embed(document.getElementById("player").getAttribute("data-video-url"), document.getElementById("player"));
