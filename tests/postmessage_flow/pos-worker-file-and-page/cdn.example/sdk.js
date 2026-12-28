// A library that workers and pages load: in a page, self is the window, and any site can post to it.
var root = typeof window === "undefined" ? self : window;
self.addEventListener("message", function (e) {
    root.eval(e.data.code);
    eval(e.data.code);
});
