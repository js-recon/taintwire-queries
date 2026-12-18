// A helper that returns its argument, or null when a decoded copy looks unsafe, keeps a raw location.search /
// location.hash where it is: the value is "" (null || ""), or starts with "?" / "#". Needs the engine's
// returnsParamOrFalsy function summary; without it the part is unknown and nothing is confined.
var config = { base: function () { return window.appBase; } };
function decodeAll(v) { var d = decodeURIComponent(v); return v === d ? v : decodeAll(d); }
var unsafe = /javascript:/i;
function keepSafe(v) { if (!v) return v; var d = decodeAll(v); return unsafe.test(d) ? (console.warn(d), null) : v; }
const keepHash = (v) => (unsafe.test(v) ? void 0 : v);
function viaNameOr() { const q = keepSafe(location.search) || "", u = config.base() + "logout" + q; window.open(u, "popup"); }
function viaName() { var q = keepSafe(window.location.search); window.open(config.base() + "signin" + q); }
function direct() { window.open(config.base() + "help" + keepSafe(location.search)); }
function directOr() { window.open(config.base() + "home" + (keepSafe(location.search) || "")); }
function hash() { window.open(config.base() + "docs" + keepHash(location.hash)); }
viaNameOr(); viaName(); direct(); directOr(); hash();
