// Vue component: config from the hash, parsed into a flat object, coerced in place (e[r] = ...) and copied with
// this.$set(config, key, value). Both write one level; neither reaches Object.prototype.
function parse(s) {
    var o = {};
    s.split("&").forEach(function (p) {
        var kv = p.split("=");
        o[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || "");
    });
    return o;
}
var component = {
    methods: {
        onHashChange: function () {
            var t = this;
            if (0 === location.hash.indexOf("#s:")) {
                var e = parse(location.hash.replace(/^(#s:)/, ""));
                Object.keys(e).forEach(function (r) {
                    ["true", "false"].includes(e[r]) && (e[r] = "true" === e[r]);
                    t.$set(t.config, r, e[r]);
                });
            }
        },
    },
};
function lookup(e, r) {
    for (var i = 0; i < r.length; i++) e = e[r[i]];
    return e;
}
