// In a browser too: window being undefined is only one of the alternatives, or the test is for the browser.
const pageUrl = () => new URL(globalThis.location.href);
function head(page, el) {
    const url = pageUrl();
    if (typeof window === "undefined" || page.inline) page.scripts.push({ id: "conf", innerHTML: `window.base="${url.host}";` });
    if (typeof window !== "undefined") el.innerHTML = `<b>${url.host}</b>`;
}
head(window.page, document.body);
