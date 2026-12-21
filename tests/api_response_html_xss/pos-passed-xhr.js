// A helper gets the xhr from its caller: the request is not known here, so no barrier.
function parseFragment(xhr) {
    var range = document.createRange();
    range.selectNode(document.body);
    return range.createContextualFragment(xhr.responseText);
}
