// A file widget builds an element with jQuery setters (attr/addClass return the jQuery object) and passes that
// element to .html(): jQuery appends a node, nothing is parsed as markup.
async function showFile(id, $item) {
    const res = await fetch('/api/files/' + id);
    const file = await res.json();
    var url, name, icon;
    if (file.isImage) {
        url = file.cdnUrl + '-/preview/';
        name = file.name;
        icon = $('<img>').attr('src', url).attr('alt', name).addClass('file-icon');
    } else {
        icon = $('<span></span>').attr('role', 'presentation').attr('class', 'file-icon');
    }
    $item.find('.preview').html(icon);
    $item.find('.label').html($('<b>').attr('title', file.name));
}
showFile(1, $('#item'));
