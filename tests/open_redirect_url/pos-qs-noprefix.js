// A URL helper that appends a query string built by a qs-style stringify with addQueryPrefix: "" or "?" + encoded
// pairs. The current query reaches the helper at one call, and its result is the redirect at another.
const withQuery = (base, params) => `${base}${Object(qs.stringify)(params, { addQueryPrefix: !1 })}`;
function login() {
    window.location.href = withQuery(config.baseURL + "/oauth/authorize", { client_id: config.clientId });
}
function callback() {
    const t = qs.parse(window.location.search, { ignoreQueryPrefix: !0 });
    history.replaceState(null, "", withQuery(location.pathname, t));
}
