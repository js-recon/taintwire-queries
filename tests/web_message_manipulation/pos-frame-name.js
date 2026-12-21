// A payment frame tells its parent it loaded, naming itself by window.name. Reported with a barrier.
function frameLoaded(frame) {
    window.parent.postMessage({ kind: "frame", frameName: window.name, action: "loaded", frame: frame }, "*");
}
frameLoaded("card");
