// The DOM runtime's own setter takes the attribute name as a parameter; this call fixes it to src, so the query picks what the frame shows.
function setAttr(node, name, value) {
    value == null ? node.removeAttribute(name) : node.setAttribute(name, value);
}
function card(node, item) {
    const query = window.location.search;
    setAttr(node, "src", `/articles/view/${item.id}${query}`);
    setAttr(node, "title", item.title);
}
card(document.querySelector("iframe"), window.item);
