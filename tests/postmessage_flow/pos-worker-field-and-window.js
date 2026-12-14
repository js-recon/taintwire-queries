// The component's own Worker replies are not cross-origin, but its window listener is: reported.
var viewer = {
    mounted: function () {
        this.decoder = new Worker("/workers/decoder.js");
        this.decoder.addEventListener("message", function (e) {
            document.getElementById("frame").setAttribute("src", URL.createObjectURL(e.data.blob));
        });
        window.addEventListener("message", function (e) {
            document.getElementById("preview").setAttribute("src", e.data.url);
        });
    },
};
