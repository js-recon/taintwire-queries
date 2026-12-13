// Vue Router: { path: v } from the query; a path that is not same-origin makes the router fall back to location.replace.
var component = {
    created: function () {
        var p = this.$route.query.back;
        this.$router.replace({ path: p != null && p.startsWith("/") ? p : "/".concat(p) });
    },
};
