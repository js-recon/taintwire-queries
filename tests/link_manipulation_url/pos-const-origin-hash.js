// A frame on a fixed origin (held in a const) with the page's hash appended: fragment of a fixed origin.
var e = "https://frames.example.net",
    n = window.location.hash,
    t = /preview=true/.test(n) ? "inner-preview.html" : "inner.html",
    o = document.createElement("iframe");
o.src = "".concat(e, "/").concat(t).concat(n);
document.body.appendChild(o);
