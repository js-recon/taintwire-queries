// The page URL sent in a fixed analytics header to the site's own endpoint: reported with a barrier. A fixed
// "Authorization" header with a value from the query string is shown, not a barrier.
fetch("/api/track", { method: "POST", headers: { "x-page-analytics": window.location.href } });
const code = new URLSearchParams(window.location.search).get("code");
fetch("/oauth/token", { method: "POST", headers: { Authorization: "Bearer ".concat(code) } });
