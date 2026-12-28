// The same table, but an entry may also be stored under the name of the callback, which the message can name: no barrier.
function locateApi(callback) {
    var pending = {};
    (function () {
        window.addEventListener("message", function (e) {
            var r = e && e.data && e.data.__apiReturn;
            r && r.callId && pending.hasOwnProperty(r.callId) && (pending[r.callId](r.returnValue, r.success), (pending[r.callId] = null));
        });
        var id = Math.random() + "";
        callback.name && (id = callback.name);
        pending[id] = callback;
        window.parent.postMessage({ __apiCall: { callId: id } }, "*");
    })();
}
