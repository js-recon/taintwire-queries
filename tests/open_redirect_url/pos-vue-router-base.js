// The base in the bundle is only the default: the page's run-time config wins, and with "/" as the base "/\evil.example"
// makes the router fall back to location.replace.
var options = { mode: "history", base: "/shop/", routes: [] };
function createRouter(config) {
    var base = (config._app && config._app.basePath) || options.base;
    return new Router(Object.assign({}, options, { base: base }));
}
var component = {
    methods: {
        done: function () {
            var next = this.$route.query.redirect;
            if (next) this.$router.replace(next);
        },
    },
};
