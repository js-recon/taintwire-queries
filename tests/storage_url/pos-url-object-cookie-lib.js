// ?accessToken= from new URL(location.href) goes to a renamed cookie library's set(k, v, { domain }).
function init(lib, domain) {
    var u = new URL(window.location.href),
        t = u.searchParams.get("accessToken");
    if (t) lib.a.set("access", t, { domain: domain });
}
