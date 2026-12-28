// The same on a script, on a field that may be another element, and on an element of unknown kind: the query can pick what is loaded.
class Loader {
    load() {
        const s = document.createElement("script");
        s.src = this.base;
        s.src += window.location.search;
    }
    frameOrScript() {
        this.el = document.createElement("iframe");
        if (this.inline) this.el = document.createElement("script");
        this.el.src += window.location.search;
    }
    given(el) {
        el.src += window.location.search;
    }
}
