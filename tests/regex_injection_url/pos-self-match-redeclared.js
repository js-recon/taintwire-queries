// A promise callback redeclares its parameter with var and assigns it the exec() result: the URL is only the exec()
// subject, and the pattern holds the id the player API returned. Reported, with the self-match as a barrier.
window.addEventListener("message", function (e) {
    if (isTrustedOrigin(e.origin)) {
        var player = new Player(e.source);
        player.getVideoId().then((e) => {
            var e = new RegExp(`[?&]start_${e}=([^&#]*)`).exec(window.location.href);
            e && e[1] && ((e = decodeURI(e[1])), player.setCurrentTime(e));
        });
    }
});
