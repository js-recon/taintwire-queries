// A session cookie set from Math.random: the cookie name says it is a session id. Reported, no barrier.
function newSession() {
    var sid = Math.random().toString(36).slice(2);
    document.cookie = "app_sid=" + sid + "; path=/";
}
newSession();
