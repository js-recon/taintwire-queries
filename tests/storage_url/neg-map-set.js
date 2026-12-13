// Map/Set-like set(k, v) without cookie options is not a cookie write.
var cache = new Map();
cache.set("q", location.search);
var u = new URL(window.location.href);
cache.set("p", u.pathname, { ttl: 5 });
