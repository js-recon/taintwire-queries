// only "true" or "false" can be captured from the URL before it is stored: reported, with the capture named
var m = location.href.match(/debugMode=(true|false)/);
if (m && m[1]) {
    sessionStorage.setItem("debug", m[1]);
}
