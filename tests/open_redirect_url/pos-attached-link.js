function addLink() {
    const anchor = document.createElement('a');
    anchor.href = location.hash.slice(1);
    document.body.appendChild(anchor);
}
addLink();
