// a tag id from the query, put in the query of a fixed tag host's script URL: reported, and the query and origin
// are not a barrier (the fixed host serves whatever container the id picks)
var id = new URLSearchParams(location.search).get("id");
var s = document.createElement("script");
s.src = "https://tags.example.com/t.js?id=" + id;
document.head.appendChild(s);
