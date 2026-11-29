// The page's own URL as the target origin: only the origin counts, so the message stays on this origin.
var info = { url: location.href };
window.postMessage(info, location.href);
