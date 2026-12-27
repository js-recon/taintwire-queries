// Each value is stored only when it equals a string the code fixes.
const params = new URLSearchParams(location.search);
const languages = [{ code: "en", name: "English" }, { code: "fr", name: "French" }];
const theme = params.get("theme");
if (theme === "light" || "dark" === theme) localStorage.setItem("theme", theme);
const lang = params.get("lang");
if (lang && languages.some((item) => item.code === lang)) localStorage.setItem("lang", lang);
const layout = params.get("layout");
["list", "grid"].includes(layout) && (document.cookie = `layout=${encodeURIComponent(layout)}; path=/`);
let mode = location.search.match(/mode=([^&]*)/);
mode && ("1" === mode[1] || "2" === mode[1]) ? ((mode = mode[1]), sessionStorage.setItem("mode", mode)) : (mode = null);
