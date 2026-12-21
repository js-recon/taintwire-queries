// The value itself is stored and read back: the parsed text comes from the URL, so it stays reported.
const raw = decodeURIComponent(location.hash.slice(1));
localStorage.setItem("prefs", raw);
apply(JSON.parse(raw || localStorage.getItem("prefs")));
