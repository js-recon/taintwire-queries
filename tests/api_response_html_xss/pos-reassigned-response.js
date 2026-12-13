async function show() {
    let response = jQuery("#placeholder");
    response = await fetch("/api/comment");
    document.getElementById("output").innerHTML = await response.text();
}
