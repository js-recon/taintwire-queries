// new URL("", base) keeps the base's path and query: not a fixed name. No barrier.
const s = document.createElement("script");
s.src = new URL("", location.href).href;
document.head.appendChild(s);
