// Other code reads the key back, as a property. The name says partner, but the text is stored raw and parsed later. No barrier, no note.
const q = new URLSearchParams(location.search);
localStorage.setItem("partnerRef", q.get("p"));
const seen = JSON.parse(localStorage.partnerRef);
fetch("/api/hello", { headers: { "X-Seen": seen.id } });
