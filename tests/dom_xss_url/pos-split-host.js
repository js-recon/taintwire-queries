// A URL taken out of the page URL (split, decode) is the attacker's, not this page's host.
var h = location.href; var w = new URL(decodeURIComponent(h.split("u=")[1])); document.getElementById("o").innerHTML = w.hostname;
