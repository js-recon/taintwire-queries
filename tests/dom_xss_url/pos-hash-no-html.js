// A $()-like helper: HTML when the string starts with "<", else a selector. location.hash starts with "#".
const looksHtml = /^\s*<(\w+|!)[^>]*>/;
function toNodes(value) {
    const box = document.createElement("div");
    looksHtml.test(value) ? box.insertAdjacentHTML("beforeend", value.trim()) : (box.textContent = value);
    return box.childNodes;
}
toNodes(location.hash);
