// The host is fixed and the value encoded, but it still picks which container the script host serves.
const id = new URLSearchParams(location.search).get("id");
const script = document.createElement("script");
script.src = "https://tags.example.com/loader.js?id=" + encodeURIComponent(id);
document.head.appendChild(script);
