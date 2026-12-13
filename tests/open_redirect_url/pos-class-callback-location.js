// A class method that navigates the window, and a callback inside a method whose this is not the instance.
class Router {
    go() {
        window.location = decodeURIComponent(location.hash.slice(1));
    }
    later() {
        setTimeout(function () {
            this.location = decodeURIComponent(location.hash.slice(1));
        }, 10);
    }
}
new Router().go();
new Router().later();
