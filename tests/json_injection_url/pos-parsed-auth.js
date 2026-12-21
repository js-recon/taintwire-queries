// An auth callback parses JSON from the fragment and keeps its token as the bearer token: login CSRF. Reported, no barrier.
var raw = decodeURIComponent(location.hash.slice(1));
if (raw) {
    var auth = JSON.parse(raw);
    localStorage.setItem("session_token", auth.authToken);
}
