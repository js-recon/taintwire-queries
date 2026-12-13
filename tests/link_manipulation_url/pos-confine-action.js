// a search term in the query of a same-origin form action: reported, and the query is a barrier
var q = new URLSearchParams(location.search).get("q");
document.forms[0].action = "/search?q=" + q;
