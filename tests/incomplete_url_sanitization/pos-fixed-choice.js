// The check only picks between values the code fixes: a cookie domain, a label, a pair of own sign-in settings, a
// fixed connection flag. A bypass switches to another fixed value: each finding is reported with a barrier.
var domain = window.location.href.indexOf("example.com") > -1 ? ".example.com" : ".example.net";
var label = -1 < location.href.indexOf("app.example.com") ? "Back to profile" : "Back to home";
function signIn(init) {
    var e, t, r = window.location.href;
    r.includes("m.example.com")
        ? ((e = "https://m.example.com/"), (t = "com.example.app.mobile"))
        : r.includes("qa.example.net")
          ? ((e = "https://qa.example.net/"), (t = "com.example.app.web"))
          : ((e = "https://www.example.com/"), (t = "com.example.app.web"));
    init({ clientId: t, redirectURI: e });
}
function connectionParams() {
    var p = { version: "1" };
    "undefined" != typeof location && location.href && -1 !== location.href.indexOf("example.io") && (p.mode = "x");
    return p;
}
