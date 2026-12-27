// One call is a same-origin link, the other sets the src of a script with the same query: the setter's sink is no barrier.
function setAttr(node, name, value) {
    value == null ? node.removeAttribute(name) : node.setAttribute(name, value);
}
function card(link, script, item) {
    const query = window.location.search;
    setAttr(link, "href", `/articles/view/${item.id}${query}`);
    setAttr(script, "src", new URLSearchParams(query).get("lib"));
}
card(document.querySelector("a"), document.createElement("script"), window.item);
