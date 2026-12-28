// The page URL only gives the cookie its domain attribute. Reported with a note, no barrier: the helper decides whether a ";" gets through.
function own(url) {
    return url.split("/")[2];
}
function keep(name, value) {
    const domain = "; domain=." + own(window.location.href);
    const text = name + "=" + encodeURIComponent(value) + "; path=/" + domain;
    document.cookie = text;
}
keep("shade", "dark");
