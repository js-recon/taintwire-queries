// A page part that the code loads and keeps in storage: the read is its own copy. Reported with a note, no barrier, as other code can write the key.
const box = document.querySelector(".icons");
const url = box.getAttribute("data-url");
const key = "icons_" + url;
const kept = localStorage.getItem(key);
if (kept !== null) box.innerHTML = kept;
const xhr = new XMLHttpRequest();
xhr.open("GET", url);
xhr.onload = function () {
    const text = xhr.responseText;
    localStorage.setItem(key, text);
};
xhr.send();
