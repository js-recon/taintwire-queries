// Keys that only look like a setting: "conversion" is not "version", and a debug token is a credential. Reported, no barrier.
var q = new URLSearchParams(window.location.search);
var ref = q.get("ref"),
    t = q.get("t");
ref && localStorage.setItem("conversion_ref", ref);
t && localStorage.setItem("debug_token", t);
