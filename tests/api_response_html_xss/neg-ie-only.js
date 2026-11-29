// An editor's paste fix-up that only runs in old IE (it returns early everywhere else).
function isIE() { return !!document.documentMode; }
function fixPaste(xhr) {
    if (!isIE()) return;
    document.getElementById("editor").innerHTML = xhr.responseText;
}
