// A decoded query value can hold a quote and close the string.
var tpl = '{"page": "${v}", "lang": "en"}';
var conf = JSON.parse(tpl.replace("${v}", decodeURIComponent(location.search.slice(3))));
