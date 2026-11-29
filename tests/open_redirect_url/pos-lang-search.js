// A language switch: lang + pathname + ("" or the current search). The value lands in the query.
var lang = document.querySelector("select").value;
var n = lang + window.location.pathname + ("" === window.location.search ? "" : window.location.search);
window.location.href = n;
