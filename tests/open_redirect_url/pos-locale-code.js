// The code lands in the query, but nothing here says what the locale is. In a routed app it comes from the same URL, and
// "/" + "/other.example" leaves the site: a note, no barrier.
function signup(locale) {
    const query = new URLSearchParams(location.search);
    location.href = "/".concat(locale, "/signup?code=").concat(query.get("code"));
}
