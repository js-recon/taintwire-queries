// The page's query picks which page fragment is fetched, and the response is parsed as HTML: reported, no barrier.
var xhr = new XMLHttpRequest();
xhr.open("GET", "/fragments/" + new URLSearchParams(location.search).get("part"));
xhr.onload = function () {
    document.getElementById("main").innerHTML = xhr.responseText;
};
xhr.send();
