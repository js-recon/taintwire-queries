// The fragment itself is written to a style property of the element it names: reported.
var el = document.getElementById("panel");
var prev = el.style.color;
el.style.color = decodeURIComponent(location.hash.slice(1)) || prev;
