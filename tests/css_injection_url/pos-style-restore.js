// A smooth-scroll helper focuses the element the fragment names and restores its outline style on blur.
var doc = typeof window < "u" && document;
var find = (h) => {
    if (typeof h != "string") return null;
    try { h = decodeURIComponent(h); } catch {}
    let el = h ? doc.getElementById(h.slice(1)) : doc.body;
    return el;
};
var focusIt = (el) => {
    const prev = el.style.outlineStyle;
    el.style.outlineStyle = "none";
    el.addEventListener("blur", function restore() {
        el.style.outlineStyle = prev || "";
    });
};
function onHash() {
    const target = find(location.hash);
    if (!target) return;
    focusIt(target);
}
window.addEventListener("hashchange", onHash);
