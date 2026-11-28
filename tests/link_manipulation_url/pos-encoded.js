// the current URL, encoded, appended to a link's query: reported, with the encoding named
var href = $("#signin").attr("href");
var param = "?from=" + encodeURIComponent(document.URL);
$("#signin").attr("href", href + param);
