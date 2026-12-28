// A consent-stub bridge as bundlers write it: the random id is assigned, not declared, the reply is looked up with
// hasOwnProperty, and a used entry is set to null. Reported with a barrier.
function locateApi(callback) {
    var pending = {};
    (function () {
        window.addEventListener("message", function (e) {
            var r = e && e.data && e.data.__apiReturn;
            r && r.callId && pending.hasOwnProperty(r.callId) && (pending[r.callId](r.returnValue, r.success), (pending[r.callId] = null));
        });
        var cb, id, request;
        (cb = callback), (id = Math.random() + ""), (request = { __apiCall: { callId: id } }), (pending[id] = cb), window.parent.postMessage(request, "*");
    })();
}
