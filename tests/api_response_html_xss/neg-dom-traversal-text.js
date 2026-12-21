// A file input's label: the text of the element after the input, later replaced by the chosen file names.
var jq = window.jQuery;
function fileInput(selector) {
    jq(selector).each(function () {
        var label = jq(this).next().text(),
            names = [];
        jq(this).on("change", function () {
            for (var i = 0; i < this.files.length; i++) names[i] = this.files[i].name;
            label = names.length ? names.join(", ") : label;
            jq(this).next().html(label);
        });
    });
}
fileInput(".file-input");
