// The field holding the listener is set from a call that makes no Worker: a window listener, reported.
function pickTarget() {
    return window;
}
function Bridge() {
    var self = this;
    this.calls = { ping: function () {} };
    this.port = pickTarget();
    this.port.addEventListener("message", function (e) {
        self.calls[e.data.method](e.data.args);
    });
}
new Bridge();
