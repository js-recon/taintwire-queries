// An app bundle that only hides the reCAPTCHA badge: not the reCAPTCHA client, so no vendor barrier.
document.querySelector(".grecaptcha-badge").style.visibility = "hidden";
var view = new URLSearchParams(location.search).get("view");
var views = { list: function () {}, grid: function () {} };
views[view]();
