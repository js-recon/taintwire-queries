// a sanitizer library read from a global (clobberable) and called on the HTML: reported, with the sanitizer named
var purify = window.DOMPurify || loadPurify();
function clean(html) {
    return purify.sanitize(html, { ALLOWED_TAGS: ["b", "i"] });
}
document.getElementById("note").innerHTML = clean(window.noteHtml);
