// A preview page loads the draft the editor stored under the id in the query.
const id = new URLSearchParams(window.location.search).get("id");
const saved = sessionStorage.getItem("preview_item_".concat(id));
if (saved) render(JSON.parse(saved));
// A table restores its column choice, stored per view (the hash or path names the view).
function viewKey() {
    return "cols_" + location.hostname + (location.hash ? location.hash : location.pathname);
}
const cols = localStorage.getItem(viewKey());
if (cols) setColumns(JSON.parse(cols));
