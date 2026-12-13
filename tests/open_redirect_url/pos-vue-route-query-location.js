// Vue options API: this.$route.query goes to location.replace on mount.
var component = {
    mounted: function () {
        var bad = Object.values(this.$route.query).some(function (v) { return v.includes("javascript"); });
        if (bad) return;
        location.replace(this.$route.query.url);
    },
};
