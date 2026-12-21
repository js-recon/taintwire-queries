// a response total formatted as money through two wrappers before .html(), of a response passed in (the request is not known here): reported, with the numeric sanitizer named
function convert(input) {
    return accounting.formatMoney(input, "$", 2);
}
function toCurrency(input) {
    return convert(input);
}
async function show(res) {
    const total = await res.text();
    $("#total").html(toCurrency(total));
}
