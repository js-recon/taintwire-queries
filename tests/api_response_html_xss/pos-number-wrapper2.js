// a response total formatted as money through two wrappers before .html(): reported, with the numeric sanitizer named
function convert(input) {
    return accounting.formatMoney(input, "$", 2);
}
function toCurrency(input) {
    return convert(input);
}
async function show() {
    const res = await fetch("/api/totals");
    const total = await res.text();
    $("#total").html(toCurrency(total));
}
