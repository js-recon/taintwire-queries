// A query-parameter reader: the name parameter is assigned the exec() result after the pattern is built from it,
// and the URL is only the exec() subject. The name is a fixed string at the call site.
function QueryReader() {}
QueryReader.prototype.getParamForOldBrowsers = function () {
    return {
        get: function (t) {
            t = new RegExp("[?&]" + t + "=([^&#]*)").exec(window.location.search);
            return null === t ? null : decodeURI(t[1]) || "";
        },
    };
};
var params = new QueryReader().getParamForOldBrowsers();
params.get("reset");
