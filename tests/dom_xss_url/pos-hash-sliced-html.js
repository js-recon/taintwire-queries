// Without its "#", or decoded into another string, the hash can start with "<".
const looksHtml = /^\s*<(\w+|!)[^>]*>/;
function toNodes(value) {
    const box = document.createElement("div");
    looksHtml.test(value) ? box.insertAdjacentHTML("beforeend", value.trim()) : (box.textContent = value);
    return box.childNodes;
}
toNodes(location.hash.slice(1));
// The regex also takes a string that doesn't start with "<".
const looseHtml = /^\s*<\w|<img/;
function toNodes2(value) {
    const box = document.createElement("div");
    looseHtml.test(value) ? box.insertAdjacentHTML("beforeend", value.trim()) : (box.textContent = value);
    return box.childNodes;
}
toNodes2(location.hash);
