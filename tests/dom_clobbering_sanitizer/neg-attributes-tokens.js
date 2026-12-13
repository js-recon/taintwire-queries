// Not Element.attributes: a parser object's attributes.tokens (minified third-party bundle).
function render(markup) {
    const holder = document.createElement("div");
    holder.innerHTML = markup;
    const r = new Parser(holder.firstChild);
    for (let [t, e] of r.attributes.tokens) if (e) r.removeAttribute(t);
}
