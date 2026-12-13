function render(markup) {
    const root = document.createElement('div');
    root.innerHTML = markup;
    for (const node of root.querySelectorAll('*')) {
        const props = {};
        for (let i = 0; i < node.attributes.length; i++) {
            const attr = node.attributes[i];
            props[attr.name] = attr.value;
        }
        node.removeAttribute('value');
    }
}
render(location.hash);
