// the hash through DOMPurify into innerHTML: reported, and the sanitizer is a barrier
document.getElementById("out").innerHTML = DOMPurify.sanitize(location.hash.slice(1));
