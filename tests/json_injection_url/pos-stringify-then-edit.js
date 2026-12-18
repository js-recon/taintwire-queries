// Not a clean round trip: the stringified text is edited with the fragment before it is parsed.
const base = JSON.stringify({ theme: "light" });
const state = JSON.parse(base.replace("}", "," + decodeURIComponent(location.hash.slice(1)) + "}"));
apply(state);
