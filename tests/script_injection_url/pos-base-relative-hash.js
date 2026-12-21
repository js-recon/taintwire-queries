// The fragment is the URL that new URL() resolves against the page: the attacker picks the script. No barrier.
const s = document.createElement("script");
s.src = new URL(location.hash.slice(1), location.href).href;
document.head.appendChild(s);
