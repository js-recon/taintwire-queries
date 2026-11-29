// The target origin of a widget frame, from new URL(widgetUrl, location.href): fixed whatever the page URL is.
function Widget(url) {
    this.url = url;
}
Widget.prototype.send = function (frame) {
    const t = new URL(this.url, window.location.href).origin,
        o = { event: "page", href: window.location.href };
    frame && frame.postMessage(o, t);
};
new Widget("https://widget.example/embed").send(document.querySelector("iframe").contentWindow);
