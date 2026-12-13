// Cross-tab storage sync: the variable first holds the stored value, then is assigned a function, and only the
// function reaches the timer (setTimeout with a function is no code sink).
function SyncStore() {
    this.cache = {};
}
SyncStore.prototype.onStorage = function (event) {
    var key = event.key, current;
    current = localStorage.getItem(key);
    if (current !== event.newValue) localStorage.setItem(key, event.newValue);
    var self = this;
    current = function () {
        self.cache[key] = localStorage.getItem(key);
    };
    event.delayed ? setTimeout(current, 10) : current();
};
var store = new SyncStore();
window.addEventListener('storage', function (e) { store.onStorage(e); });
