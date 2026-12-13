// the sanitizer wrapped in an arrow function with an expression body: reported, with the sanitizer named
var purify = window.DOMPurify || loadPurify();
const clean = (html) => purify.sanitize(html, { ALLOWED_TAGS: ["b", "i"] });
document.getElementById("note").innerHTML = clean(window.noteHtml);
