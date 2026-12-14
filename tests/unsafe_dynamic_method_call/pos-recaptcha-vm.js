// A reCAPTCHA-style client: its widget class names identify the file, and its obfuscated VM dispatches computed
// calls over its own tables. Reported with a barrier, so it shows only with the explained findings.
(function () {
    var V = ["rc-anchor", "rc-anchor-checkbox", "recaptcha-checkbox"];
    var D = { a: function (x) { return x; }, b: function (x) { return x.length; } };
    function step(n) {
        var x = document.URL;
        return D[x.slice(n, n + 1)](x);
    }
    step(V.length);
})();
