// The request URL is an attribute of an element on the page. The markup can name an endpoint that returns user content as well as a static
// file, and both read the same, so there is no barrier: a "load more" link, and an icon sheet.
document.querySelector(".more").addEventListener("click", (event) => {
    const link = event.currentTarget;
    const xhr = new XMLHttpRequest();
    xhr.addEventListener("load", () => {
        document.querySelector(".list").innerHTML = xhr.responseText;
    });
    xhr.open("GET", link.dataset.href);
    xhr.send();
});
const sheet = document.querySelector(".icon-sheet");
const request = new XMLHttpRequest();
request.open("GET", sheet.getAttribute("data-url"));
request.onload = () => {
    sheet.innerHTML = request.responseText;
};
request.send();
