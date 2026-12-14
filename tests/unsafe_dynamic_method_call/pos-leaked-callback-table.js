// Callbacks under random ids, but the table itself is handed out (api.calls = pending), so other code can add any
// method to it: no barrier.
var api = (function () {
    var pending = {};
    function send(cb) {
        var id = Math.random() + "";
        pending[id] = cb;
        window.parent.postMessage({ id: id }, "*");
    }
    window.addEventListener("message", function (e) {
        pending[e.data.id](e.data.result);
    });
    return { send: send, calls: pending };
})();
