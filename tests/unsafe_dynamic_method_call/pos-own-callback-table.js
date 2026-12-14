// A consent-stub bridge: each call goes to the parent frame with a random call id, and the reply message calls the
// callback stored under that id. The table holds only those callbacks: reported with a barrier.
function locateApi() {
    var pending = {};
    window.__api = function (command, version, callback) {
        var callId = Math.random() + "";
        pending[callId] = callback;
        window.parent.postMessage({ __apiCall: { command: command, version: version, callId: callId } }, "*");
    };
    window.addEventListener("message", function (e) {
        var d = e.data;
        if ("string" == typeof d)
            try {
                d = JSON.parse(e.data);
            } catch (x) {}
        if (d.__apiReturn) {
            var r = d.__apiReturn;
            "function" == typeof pending[r.callId] && (pending[r.callId](r.returnValue, r.success), delete pending[r.callId]);
        }
    });
    return window.__api;
}
locateApi();
