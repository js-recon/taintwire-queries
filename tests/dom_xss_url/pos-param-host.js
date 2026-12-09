function parse(v) {
    return new URL(v);
}
var u = parse(new URLSearchParams(location.search).get("u"));
document.getElementById("out").innerHTML = "<b>" + u.hostname + "</b>";
var w = new URL(location.href.split("u=")[1]);
document.getElementById("out2").innerHTML = "<b>" + w.hostname + "</b>";
