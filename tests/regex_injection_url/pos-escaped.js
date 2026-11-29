// the URL, regex-escaped, inside a pattern: reported, with the escape named
var base = location.href.split("#")[0].replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
var re = new RegExp("^\\s*(" + base + ")?#");
console.log(re.test(document.activeElement.href));
