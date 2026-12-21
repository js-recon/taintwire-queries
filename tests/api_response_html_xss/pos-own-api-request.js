// The app's own API, at a fixed same-origin path, returns user content that goes into the page: the stored XSS case,
// reported with no barrier.
async function showComment(id) {
    const res = await fetch("/api/comment");
    document.getElementById("comment").innerHTML = (await res.json()).body;
}
showComment();
