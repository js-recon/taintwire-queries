// The head script is only written during server-side rendering; in a browser window is defined, so this never runs.
const pageUrl = () => new URL(globalThis.location.href);
function head(page) {
    const url = pageUrl();
    typeof window > "u" && page.scripts.push({ id: "conf", innerHTML: `window.base="${page.host || url.host}";` });
}
head(window.page);
