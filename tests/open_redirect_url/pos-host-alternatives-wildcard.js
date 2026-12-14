// The host label is matched with a wildcard after the alternatives, so it can carry any text: no barrier.
var e = location.href.match(/env=(staging|preview).*/i);
location.href = "//login." + (e && e[0]) + ".example.com/";
