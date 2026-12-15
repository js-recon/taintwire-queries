// A session token from the query string written to a cookie with a fixed name: login CSRF. Reported, no barrier.
let t = new URLSearchParams(window.location.search).get("token");
t && (document.cookie = "app_session=" + t + "; path=/");
