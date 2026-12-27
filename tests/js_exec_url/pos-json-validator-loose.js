// A validator that lets names through, one that is negated, and a text that changes after the test.
let text = decodeURIComponent(location.hash.slice(1));
function looksJson(value) {
    return /^[\],:{}\s]*$/.test(value.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g, "@").replace(/\w+|"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g, "]").replace(/(?:^|:|,)(?:\s*\[)+/g, ""));
}
if (looksJson(text)) window.first = eval("(" + text + ")");
function isJson(value) {
    return /^[\],:{}\s]*$/.test(value.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g, "@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g, "]").replace(/(?:^|:|,)(?:\s*\[)+/g, ""));
}
if (!isJson(text)) window.second = eval("(" + text + ")");
if (isJson(text)) {
    text = decodeURIComponent(text);
    window.third = eval("(" + text + ")");
}
