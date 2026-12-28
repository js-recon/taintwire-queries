// The raw fragment or query goes back into the URL: always "" or "#..." / "?...", so the page stays where it is.
function onHashChange() {
    var t = window.location.hash;
    isAnchor(t) && router.push(t);
}
function keepQuery() {
    if (mode === "reload") location.href = location.search;
}
