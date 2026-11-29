// new URL(u) with an attacker-chosen u: its origin is not fixed (no confinement).
var u = location.hash.slice(1);
var t = new URL(u, location.href).origin;
parent.postMessage({ href: location.href }, t);
