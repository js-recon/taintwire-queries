// Nothing in this code reads the key back. Reported with a note, no barrier: a script loaded later can be the reader.
const q = new URLSearchParams(location.search).get("origin_shop");
q ? localStorage.setItem("last_shop", q) : localStorage.removeItem("last_shop");
