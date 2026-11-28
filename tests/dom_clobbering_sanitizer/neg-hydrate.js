// A virtual-DOM diff on an existing node: it may set innerHTML from props, reads node.attributes into a props map
// while hydrating, and removes one attribute elsewhere. The attribute loop removes nothing, so it is no sanitizer.
function diffElementNodes(dom, newProps, oldProps, isHydrating) {
    var i, v, html = newProps.dangerouslySetInnerHTML;
    if (isHydrating) {
        oldProps = {};
        for (i = 0; i < dom.attributes.length; i++) {
            v = dom.attributes[i];
            oldProps[v.name] = v.value;
        }
    }
    if (html) {
        dom.innerHTML = html.__html;
    }
    if ("value" in newProps && newProps.value === undefined) {
        dom.removeAttribute("value");
    }
    return oldProps;
}
diffElementNodes(document.getElementById("app"), window.__props, null, true);
