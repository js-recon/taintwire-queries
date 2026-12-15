// The page URL without its fragment in a url field, posted to "*": reported with a barrier.
window.parent.postMessage({ type: "loaded", url: window.location.href.split("#")[0] }, "*");
