// the URL with only some metacharacters escaped, inside a pattern: reported, and the escape is not a barrier
var base = location.href.split("#")[0].replace(/[.*]/g, "\\$&");
var re = new RegExp("^(" + base + ")?#");
console.log(re.test(document.activeElement.href));
