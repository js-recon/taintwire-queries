// A bot-check middleware opens a verification popup and waits for one "child" message, then stores the returned
// token object as a cookie and reloads. The listener removes itself, but it has no origin check: reported, with the
// one-shot listener as an annotation only.
function verify(api, popupUrl, Popup) {
    return new Promise(function (resolve, reject) {
        function onClose() {
            popup.removeEventListener("close", onClose);
            window.removeEventListener("message", onMessage);
            reject("cancelled");
        }
        function onMessage(b) {
            var e;
            try {
                e = JSON.parse(b.data) || {};
            } catch (x) {}
            if (e && "child" === e.type) {
                popup.removeEventListener("close", onClose);
                window.removeEventListener("message", onMessage);
                popup.hide();
                var n = JSON.parse(decodeURIComponent(e.content));
                document.cookie = "bot_token=" + JSON.stringify(n) + ";";
                window.location.reload();
            }
        }
        var popup = new Popup("", popupUrl);
        popup.addEventListener("close", onClose, false);
        window.addEventListener("message", onMessage, false);
        popup.show();
    });
}
