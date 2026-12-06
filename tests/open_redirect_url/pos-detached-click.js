function openLink() {
    const anchor = document.createElement('a');
    anchor.href = location.hash.slice(1);
    anchor.click();
}
openLink();
