// window.name parsed only inside a native-app container (a user-agent flag): reported, with the gate named
var isApp = /MyNativeApp/.test(navigator.userAgent);
function readContainer() {
    if (isApp) {
        var data = JSON.parse(window.name);
        return data.version;
    }
}
