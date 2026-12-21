// The fragment names the script to fetch, and its text is run: reported, no barrier.
async function plugin() {
    const res = await fetch(location.hash.slice(1));
    eval(await res.text());
}
plugin();
