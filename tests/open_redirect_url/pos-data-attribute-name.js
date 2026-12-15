// Query values copied onto a widget container as data-* attributes: every computed name holds a fixed "-", so it is
// never href/src/action/formaction/srcdoc. The key list comes from an IIFE (options given) or an array literal.
var prefix = "data-widget";
function attrs(el, e) {
    var t, n, r;
    (e
        ? (function (e) {
              var c = e.cat;
              return [{ key: "".concat(prefix, "-category-id"), value: c }];
          })(e)
        : ((t = new URLSearchParams(window.location.search)),
          (n = t.get("cat")),
          (r = t.get("fam")),
          [
              { key: "".concat(prefix, "-category-id"), value: n },
              { key: prefix + "-family-id", value: r },
          ])
    ).forEach(function (e) {
        return e.value && el.setAttribute("".concat(e.key), e.value);
    });
}
attrs(document.body, null);
