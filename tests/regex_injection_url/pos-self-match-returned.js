// The reader called on its own result: the first match (a URL value) becomes the second pattern, unescaped. Reported,
// with no barrier: the match result leaves the function before it reaches the pattern.
function get(t) {
    t = new RegExp("[?&]" + t + "=([^&#]*)").exec(location.search);
    return t && t[1];
}
get(get("k"));
