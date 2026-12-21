// A comment list rendered from the app's API inside a jQuery ready callback.
jQuery(function ($) {
    $("#reload").on("click", async function () {
        const res = await fetch("/api/comments");
        $("#comments").html(await res.text());
    });
});
