// A rotating headline: each word's letters are wrapped in <i> for the animation.
jQuery(document).ready(function ($) {
    $(".headline b").each(function () {
        var word = $(this),
            letters = word.text().split("");
        for (var i in letters) letters[i] = "<i>" + letters[i] + "</i>";
        word.html(letters.join(""));
    });
});
