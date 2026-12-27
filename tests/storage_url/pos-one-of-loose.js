// None of these keeps the stored value to the fixed strings.
const params = new URLSearchParams(location.search);
const allowed = [{ code: "en" }, { code: params.get("extra") }];
const a = params.get("a");
if (a === "x" || a.length > 3) localStorage.setItem("a", a); // one alternative is open
const b = params.get("b");
if (b === "x") log(b);
else localStorage.setItem("b", b); // the rejecting branch
const c = params.get("c");
const d = params.get("d");
if (c === "x") localStorage.setItem("d", d); // another value is checked
if (c !== "x") localStorage.setItem("c", c); // the check is negated
const e = params.get("e");
if (allowed.some((item) => item.code === e)) localStorage.setItem("e", e); // the list holds a URL value
const f = params.get("f");
if (f.includes("x")) localStorage.setItem("f", f); // a substring test
let h = params.get("h");
if (h === "x") { h = params.get("i"); localStorage.setItem("h", h); } // changed after the check
const j = params.get("j");
if (j === "x") localStorage.setItem("j", j + location.hash); // more than the checked value
let m = location.search.match(/m=([^&]*)&n=([^&]*)/);
if ("1" === m[1]) { m = m[2]; sessionStorage.setItem("m", m); } // another group is stored
