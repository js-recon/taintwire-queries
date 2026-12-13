// The undeclared global `name` is window.name: it is put into HTML.
function renderOption(option, typed) {
    var m = option.label.match(new RegExp(typed, "i")),
        hit = m ? m[0] : name;
    return createElement("div", { dangerouslySetInnerHTML: { __html: option.label.replace(new RegExp(hit, "g"), "<b>" + hit + "</b>") } });
}
