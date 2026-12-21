// The <base> made in a separate document is moved into the page: it changes how every relative URL resolves.
function setBase(base) {
    const doc = document.implementation.createHTMLDocument('');
    const baseEl = doc.createElement('base');
    document.head.appendChild(baseEl);
    baseEl.href = base;
}
setBase(location.hash.slice(1));
