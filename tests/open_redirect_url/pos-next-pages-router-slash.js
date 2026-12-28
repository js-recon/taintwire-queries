// "/" + value in both Next routers and in location.href. The pages router collapses // and \, but "/\t/evil.example" and
// "/\n/evil.example" pass its check and the URL parser drops the tab: every one of these leaves the site.
var modules = {
    11: function (module, exports, require) {
        var RouterContext = require(13).RouterContext;
        exports.useRouter = function () { return React.useContext(RouterContext); };
    },
    12: function (module, exports, require) {
        var AppRouterContext = require(14).AppRouterContext;
        exports.useRouter = function () { return React.useContext(AppRouterContext); };
    },
    21: function (module, exports, require) {
        var pages = require(11);
        exports.default = function () {
            var e = (0, pages.useRouter)();
            useEffect(function () { e.push("/".concat(e.query.id)); }, [e]);
        };
    },
    22: function (module, exports, require) {
        var app = require(12);
        exports.default = function () {
            var r = (0, app.useRouter)();
            var id = new URLSearchParams(location.search).get("id");
            return function () { r.push("/" + id + "/login"); };
        };
    },
    23: function (module, exports, require) {
        var pages = require(11);
        exports.default = function () {
            var locale = (0, pages.useRouter)().query.locale || "en";
            return function () { location.href = "/".concat(locale, "/help"); };
        };
    },
};
