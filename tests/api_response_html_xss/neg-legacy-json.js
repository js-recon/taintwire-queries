// A request library's JSON parse with an eval fallback for browsers without JSON: the fallback can't run today.
var context = window;
function parseResponse(xhr) {
    var r = xhr.responseText;
    return context.JSON ? context.JSON.parse(r) : eval("(" + r + ")");
}
