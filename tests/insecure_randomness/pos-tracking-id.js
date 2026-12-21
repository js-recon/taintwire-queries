// A tracking session id for analytics: reported with a barrier, the name says it is a tracking id, not a login session.
function trackingId() {
    var e = sessionStorage.getItem("tracking_visit_session");
    if (!e) {
        e = Date.now() + "-" + Math.random().toString(36).substring(2, 15);
        sessionStorage.setItem("tracking_visit_session", e);
    }
    return e;
}
trackingId();
