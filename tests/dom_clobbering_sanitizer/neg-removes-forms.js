// a banner sanitizer that first removes script/iframe/object/embed/form elements, then strips on* attributes: a
// clobbering <form> is gone before the attribute loop reads node.attributes
const clean = (html) => {
    const t = document.createElement("div");
    t.innerHTML = html;
    const tags = ["script", "iframe", "object", "embed", "form"];
    tags.forEach((a) => {
        const r = t.getElementsByTagName(a);
        for (let c = r.length - 1; c >= 0; c--) r[c].parentNode.removeChild(r[c]);
    });
    const o = t.getElementsByTagName("*");
    for (let a = 0; a < o.length; a++) {
        const r = o[a], l = r.attributes;
        for (let c = l.length - 1; c >= 0; c--) {
            const d = l[c].name;
            d.startsWith("on") && r.removeAttribute(d);
        }
    }
    return t.innerHTML;
};
