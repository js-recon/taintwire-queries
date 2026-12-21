// The same config host as the src of an iframe navigates the frame: no image confinement.
var host = (window.TRACKER || {}).server;
var f = document.createElement("iframe");
f.src = host + "/frame";
document.body.appendChild(f);
