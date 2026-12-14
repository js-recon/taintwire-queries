// A UI language from the query string sent as a fixed "lang" header: the name is fixed and changes nothing in
// how the request is handled. A fixed token header with the same value is shown, not a barrier.
const q = new URLSearchParams(window.location.search),
    mode = q.get("mode"),
    lang = q.get("ui");
const req = { headers: new Headers() };
mode && lang && req.headers.set("lang", lang);
const xhr = new XMLHttpRequest();
xhr.setRequestHeader("X-Token", q.get("token"));
