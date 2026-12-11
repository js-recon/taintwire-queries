// the hash, HTML-escaped, inside an href in markup: reported, and the escaper is not a barrier
// (javascript: needs no markup characters)
var h = location.hash.slice(1);
document.getElementById("out").innerHTML = '<a href="' + escapeHtml(h) + '">open</a>';
