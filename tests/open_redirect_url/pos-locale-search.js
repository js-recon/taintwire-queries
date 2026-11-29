// A locale switch: "/" + locale + path + the current search (or ""). The value lands in the query.
var locale = document.documentElement.lang || "en";
var rest = document.body.getAttribute("data-path");
var n = "/".concat(locale).concat(rest).concat(location.search ? location.search : "");
location.href = n;
