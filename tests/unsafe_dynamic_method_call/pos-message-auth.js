// a messenger that handles a message only when it carries the instance's random key and passes an origin
// predicate: reported, with the guard as a gate and both reads as message-auth
var bindingKey = Math.random().toString(36);
window.addEventListener("message", function (e) {
    if (e.data && bindingKey === e.data.messenger && (!isAllowed || isAllowed(e))) {
        callbacks[e.data.nonce](e.data.response);
    }
});
