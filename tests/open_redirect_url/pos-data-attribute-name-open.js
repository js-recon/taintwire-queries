// The name is not always a fixed "-" join: one key comes from the query, and the IIFE may return another list.
var prefix = "data-widget";
function attrs(el, e) {
    var t, n, r;
    (e
        ? (function (e) {
              if (e.raw) return e.raw;
              return [{ key: "".concat(prefix, "-category-id"), value: e.cat }];
          })(e)
        : ((t = new URLSearchParams(window.location.search)),
          (n = t.get("cat")),
          (r = t.get("fam")),
          [
              { key: "".concat(prefix, "-category-id"), value: n },
              { key: "".concat(prefix, n), value: r },
          ])
    ).forEach(function (e) {
        return e.value && el.setAttribute("".concat(e.key), e.value);
    });
}
attrs(document.body, null);
