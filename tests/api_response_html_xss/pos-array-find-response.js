// .find(fn) on an array of responses picks a response, not a DOM selection: reported.
async function show(urls) {
    const responses = await Promise.all(urls.map((u) => fetch(u)));
    const html = await responses.find((r) => r.ok).text();
    document.getElementById("out").innerHTML = html;
}
