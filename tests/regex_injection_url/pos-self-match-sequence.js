// getParameterByName(name, url) inlined in a sequence: the fixed name is bracket-escaped, then reassigned to the exec()
// result; the URL is only the exec() subject. Reported, with the self-match as a barrier.
$(document).ready(function () {
    var e, t = "#" + (e = "item", t = t || window.location.href, e = e.replace(/[\[\]]/g, "\\$&"),
        (e = new RegExp("[?&]" + e + "(=([^&#]*)|&|#|$)").exec(t)) ? (e[2] ? decodeURIComponent(e[2].replace(/\+/g, " ")) : "") : null);
    if ($(t).length > 0) $(t).parent().toggle();
});
