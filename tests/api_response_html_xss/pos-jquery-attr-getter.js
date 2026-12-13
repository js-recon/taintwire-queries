// attr(name) with one argument is a getter: it returns the attribute string, which .html() parses as markup.
async function showFile(id, $item) {
    const res = await fetch('/api/files/' + id);
    const file = await res.json();
    var icon = $('<img>').attr('alt', file.name);
    $item.find('.label').html(icon.attr('alt'));
}
showFile(1, $('#item'));
