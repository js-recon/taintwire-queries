function saveReturnPath() {
    var p = window.location.pathname + window.location.search;
    localStorage.setItem(KEYS.RETURN_PATH, p);
}
function saveReturnPath2(key) {
    try {
        globalThis.sessionStorage.setItem(key, globalThis.location.pathname + globalThis.location.search);
    } catch {}
}
