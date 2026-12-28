// The message is a fixed text, but it is a question: the page asks the site that embeds it for its settings, and trusts
// the answer because it comes from the origin the question went to. Any site can embed the page and answer: no barrier.
const QUERY = "embed-settings";
function hostOrigin() {
    const r = document.referrer;
    return r ? new URL(r).origin : null;
}
const origin = hostOrigin();
window.addEventListener("message", (e) => {
    if (e.source === window.top && e.origin === origin) loadPlugin(e.data.plugin);
});
window.top.postMessage({ type: QUERY }, origin);
