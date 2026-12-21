// An analytics cookie "app_info" whose value holds the sub-field "ssid=": the cookie's name says nothing secret.
function setInfo() {
    var f = Math.round(Math.random() * 2147483647) * (new Date().getUTCMilliseconds() % 1e10);
    document.cookie = "app_info=ssid=s" + f + "; path=/; domain=example.com;";
}
setInfo();
