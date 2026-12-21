// A login redirect whose host label is one of two fixed names captured from the URL, else "m": the label can only
// be a fixed string, so reported with a barrier.
function login() {
    var e = location.host.match(/staging|preview/i);
    (e = e && e[0]) || (e = (e = location.href.match(/env=(staging|preview)/i)) && e[1]), (e = e || "m");
    location.href = "//login." + e + ".example.com/login?next=" + encodeURIComponent(location.href);
}
login();
