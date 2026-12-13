// Decoded after the raw URL is put in: %22 becomes a quote.
var tpl = '{"page": "${url}"}';
var conf = JSON.parse(decodeURIComponent(tpl.replace("${url}", location.href)));
