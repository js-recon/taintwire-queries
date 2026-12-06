function publish() {
    const anchor = document.createElement('a');
    anchor.href = location.hash.slice(1);
    publishLink(anchor);
}
publish();
