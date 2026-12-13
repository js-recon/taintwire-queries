function render(markup) {
    const root = document.createElement('div');
    root.innerHTML = markup;
    for (const node of root.querySelectorAll('*')) {
        const props = {};
        Array.from(node.attributes).forEach(attr => { props[attr.name] = attr.value; });
        node.removeAttribute('value');
    }
}
render(location.hash);
