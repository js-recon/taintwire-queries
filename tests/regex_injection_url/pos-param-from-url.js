// The same query-parameter reader, called with a name read from the URL: the pattern holds the URL value, unescaped.
function getParam(t) {
    t = new RegExp("[?&]" + t + "=([^&#]*)").exec(window.location.search);
    return null === t ? null : decodeURI(t[1]) || "";
}
getParam(location.hash.slice(1).toLowerCase());
