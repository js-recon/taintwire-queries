// Path segments of the URL, and the last one cleared by a numeric index: never __proto__. (a = a[0] elsewhere in the
// file makes the name-based cursor-walk shape match.)
function normalize(a) {
    a = a.split("/");
    [].indexOf(a[a.length - 1]) >= 0 && (a[a.length - 1] = "");
    return a.join("/");
}
function head(a) {
    a = a[0];
    return a;
}
normalize(location.href);
