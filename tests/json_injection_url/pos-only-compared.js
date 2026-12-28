// The parsed fields are only compared, never written anywhere: the first compare is a login nonce that a payload of
// {"nonce":null} passes when nothing is stored, the second decides whether the visitor counts as logged in.
// Reported, no barrier: a comparison picks the branch, and the branch is what the payload is after.
function sameNonce(nonce) {
    var saved = sessionStorage.getItem("login"),
        expected = saved && JSON.parse(saved).nonce;
    return nonce === expected;
}
function finishLogin(done) {
    var params = new URLSearchParams(location.hash.slice(1));
    if (!sameNonce(JSON.parse(params.get("state")).nonce)) return done(new Error("wrong nonce"));
    done(null, params.get("access_token"));
}
function isLoggedIn() {
    return JSON.parse(window.name).user.guest === 0;
}
finishLogin(startSession);
