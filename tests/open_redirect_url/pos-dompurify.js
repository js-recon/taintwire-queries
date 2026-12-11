// the query through DOMPurify into a navigation: reported, and the sanitizer is not a barrier there
var next = new URLSearchParams(location.search).get("next");
location.href = DOMPurify.sanitize(next);
