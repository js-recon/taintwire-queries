// Callbacks under random ids, but the table is a top-level var, so a window property other scripts can fill:
// no barrier.
var pending = {};
function send(cb) {
    var id = Math.random() + "";
    pending[id] = cb;
    window.parent.postMessage({ id: id }, "*");
}
window.addEventListener("message", function (e) {
    pending[e.data.id](e.data.result);
});
