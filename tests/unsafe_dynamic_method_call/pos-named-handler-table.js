// An RPC bridge whose table is filled by name through a public register(): the message picks any registered
// handler. Same reply shape as a callback table, but the keys are names, not random ids: no barrier.
var handlers = {};
function register(name, fn) {
    handlers[name] = fn;
}
window.addEventListener("message", function (e) {
    var d = JSON.parse(e.data);
    "function" == typeof handlers[d.method] && handlers[d.method](d.params);
});
