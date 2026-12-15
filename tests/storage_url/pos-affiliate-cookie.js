// An affiliate referral id from the query string kept in a cookie with a fixed name: the name says it is a tracking
// setting. Reported with a barrier.
let ref = new URLSearchParams(window.location.search).get("ref");
ref && (document.cookie = "affiliate_ref=".concat(ref, "; ").concat("domain=.example.com", "; path=/; max-age=").concat(2592000));
