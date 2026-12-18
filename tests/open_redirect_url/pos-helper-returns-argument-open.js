// Must not be confined: the helper changes the value, may return a fixed URL, or returns a value that isn't the raw
// query string, so the part can be anything.
var config = { base: function () { return window.appBase; } };
function strip(v) { return v.slice(1); }
function orHome(v) { return v ? v : "/home"; }
function keep(v) { return v.indexOf("javascript:") < 0 ? v : null; }
function transformed() { window.open(config.base() + "logout" + strip(location.search)); }
function fixedFallback() { window.open(config.base() + "signin" + orHome(location.search)); }
function notTheQuery() { window.open(keep(new URLSearchParams(location.search).get("next"))); }
function hashSlice() { var h = keep(location.hash.slice(1)); window.open(config.base() + "docs" + h); }
transformed(); fixedFallback(); notTheQuery(); hashSlice();
