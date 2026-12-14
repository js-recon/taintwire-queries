// A product page swaps itself for a variant page of the same host, by name from the page's own links: the app's own
// pages, not a vendor host or static file, so reported with no barrier.
function* switchTo(variant, product) {
    var html = yield (yield fetch("https://" + window.location.hostname + "/products/" + product + "/" + variant)).text();
    document.open();
    document.write(html);
    document.close();
}
