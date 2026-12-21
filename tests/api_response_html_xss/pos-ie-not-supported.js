// Old IE is turned away first; every other browser renders the response.
function isIE() { return !!document.documentMode; }
function render(xhr) {
    if (isIE()) return;
    document.getElementById("out").innerHTML = xhr.responseText;
}
