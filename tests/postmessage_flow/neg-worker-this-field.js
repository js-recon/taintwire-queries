// A lazy image component: its own Worker fetches the image and posts back a Blob, shown through an object URL.
var f = {
  mounted: function () {
    this.loaderWorker = new Worker("/workers/loader.js");
  },
  methods: {
    workerEvent: function (e) {
      var t = this,
        o = this.$refs.image;
      this.loaderWorker.addEventListener("message", function (e) {
        var r = e.data,
          l = URL.createObjectURL(r.blob);
        ((o.onload = function () {
          (o.removeAttribute("data-src"), URL.revokeObjectURL(l));
        }),
          o.setAttribute("src", l),
          (t.isLoaded = !0));
      });
    },
  },
};
