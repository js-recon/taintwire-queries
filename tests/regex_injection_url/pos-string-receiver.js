// A string receiver (only string members are used on it) matched against a URL value: reported.
var title = document.title.trim();
var q = location.hash.slice(1);
if (title.length) console.log(title.toLowerCase().match(q));
