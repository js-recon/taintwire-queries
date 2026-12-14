// A mobile menu header repeats the text of the parent item's own link.
function addHeader(item) {
    var parent = item.parent(),
        title = parent.find("> a").text().trim();
    var header = jQuery('<li class="nav-header"><span class="back">' + (title || "Back") + "</span></li>");
    item.prepend(header);
}
addHeader(jQuery(".sub-menu"));
