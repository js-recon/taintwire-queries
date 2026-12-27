// Beacons: the value is only the address of an image, on a named and on an unnamed Image.
let url = "//stats.example.com/pixel.gif";
url += "?r=" + encodeURIComponent(document.referrer);
const image = new Image();
image.src = url;
new Image().src = "//stats.example.com/pixel.gif?ref=" + encodeURIComponent(document.referrer);
