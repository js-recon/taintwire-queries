// A cached theme stylesheet written into a <style> element, found by id or made: its text is CSS, never parsed as HTML.
function applyTheme(w) {
    var cfg = JSON.parse(w.localStorage.getItem("theme_cache"));
    if (cfg && cfg.css) {
        var id = "theme-style",
            el = document.getElementById(id);
        el ? (el.innerHTML = cfg.css) : (((el = document.createElement("style")).id = id), (el.innerHTML = cfg.css), document.head.appendChild(el));
    }
}
applyTheme(window);
