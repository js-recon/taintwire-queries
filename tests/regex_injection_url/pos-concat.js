// A URL value concatenated into the pattern unescaped.
var key = location.hash.substring(1);
var m = new RegExp("[?&]" + key + "=([^&#]*)").exec(document.cookie);
console.log(m && m[1]);
