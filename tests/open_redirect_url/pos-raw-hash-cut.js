// The fragment without its "#", a parameter of the query, a name that another value is written to, and a function that another call fills: any URL.
function cut() {
    var h = window.location.hash;
    location.href = h.slice(1);
}
function param() {
    var q = new URLSearchParams(location.search);
    location.href = q.get("next");
}
function rewritten() {
    var h = window.location.hash;
    if (h) h = target();
    location.href = h;
}
function go(u) {
    location.href = u;
}
go(location.hash);
go(target());
