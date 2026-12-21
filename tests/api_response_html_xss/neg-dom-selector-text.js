// A map label shows the page's own title element, read through a bundled jQuery import.
var jq = require("jquery");
function Label() {
    this.span = document.createElement("span");
}
Label.prototype.draw = function () {
    this.span.innerHTML = (0, jq.default)("#map-title").text();
};
new Label().draw();
