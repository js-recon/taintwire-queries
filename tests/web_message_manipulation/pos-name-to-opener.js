// window.name relayed to the opener, which did not name this window: reported, no barrier.
window.opener.postMessage({ frameName: window.name }, "*");
