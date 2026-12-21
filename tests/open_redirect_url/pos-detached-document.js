// A URL resolver: a <base> and an <a> inside a document made by createHTMLDocument. Only the resolved href is read
// back; neither element is in the page, so nothing navigates.
function resolve(url, base) {
    const doc = document.implementation.createHTMLDocument('');
    const baseEl = doc.createElement('base');
    const link = doc.createElement('a');
    doc.head.appendChild(baseEl);
    doc.body.appendChild(link);
    baseEl.href = base;
    link.href = url;
    return link.href;
}
console.log(resolve(location.hash.slice(1), document.baseURI));
