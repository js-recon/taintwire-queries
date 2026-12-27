// The setter maps the name before it uses it, so "href" at the call may be another attribute at the sink.
const alias = { href: "xlink:href" };
function setAttr(node, name, value) {
    name = alias[name] || name;
    node.setAttribute(name, value);
}
function card(node, item) {
    const query = window.location.search;
    setAttr(node, "href", `/articles/view/${item.id}${query}`);
}
card(document.querySelector("use"), window.item);
