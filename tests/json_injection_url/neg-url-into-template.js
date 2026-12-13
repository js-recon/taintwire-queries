// The raw page URL replaces a placeholder in a JSON template: it holds no raw quote, so it stays inside the string.
var tpl = '{"page": "${url}", "lang": "en"}';
var conf = JSON.parse(tpl.replace("${url}", location.href));
