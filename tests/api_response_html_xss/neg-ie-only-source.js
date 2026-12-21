// An editor's quote command. Old IE gets a hand-written rewrap of the block's text; other browsers use execCommand.
function isIE() { return !!document.documentMode; }
function make(html) {
    var box = document.createElement("div");
    box.innerHTML = html;
    return box.firstChild;
}
function quote(editor) {
    var block = editor.selection.containerElem();
    if (!isIE()) return void document.execCommand("formatBlock", false, "<blockquote>");
    var text = block.text();
    block.replaceWith(make("<blockquote>" + text + "</blockquote>"));
}
function unquote(editor) {
    var block = editor.selection.containerElem();
    if (isIE()) {
        block.replaceWith(make("<p>" + block.text() + "</p>"));
    } else {
        document.execCommand("formatBlock", false, "<p>");
    }
}
