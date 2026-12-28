// The page's own path and query. The path of https://site//other.example/x starts with "//", so this is no proof that the page
// stays on the site: a note, no barrier. A router's pathname is the route pattern of the build ("/shop/[id]"), always one "/".
function strip() {
    location.replace(window.location.pathname + window.location.search);
}
function lang(l) {
    const q = new URLSearchParams(location.search);
    q.set("lang", l);
    location.href = `${location.pathname}?${q.toString()}`;
}
function hydrate(router) {
    router.replace(router.pathname + "?" + new URLSearchParams(location.search));
}
