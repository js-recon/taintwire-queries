// The page's query appended to the URL of a frame this code makes: only the query of that page.
class Widget {
    constructor() {
        this.frame = null;
    }
    show() {
        const frame = document.createElement("iframe");
        frame.src = "https://widget.example/v1/frame.html";
        frame.src += window.location.search;
    }
    form() {
        const f = document.createElement("iframe");
        this.frame = f;
        this.frame.src = this.formUrl;
        if (window.location.search) {
            this.frame.src += window.location.search;
        }
    }
}
