// An OAuth implicit-flow callback page tells its opener it loaded, with its URL: location.href carries the fragment
// (#access_token=...), and the target is "*", so any opener gets the token. Reported, no barrier.
function done() {
    window.opener.postMessage({ type: "auth-callback", url: window.location.href }, "*");
    window.close();
}
done();
