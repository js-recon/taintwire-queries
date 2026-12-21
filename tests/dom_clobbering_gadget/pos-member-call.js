// A method of the clobberable value is called: an <a id=APP_CDN> has toString(), which returns its href. Reported.
const cdn = window.APP_CDN || defaultCdn;
const s = document.createElement("script");
s.src = cdn.toString() + "/widget.js";
document.head.appendChild(s);
