// a response total formatted as money before .html(): reported, with the numeric sanitizer on the way
function formatTotal(input) {
    return accounting.formatMoney(input, "$", 2);
}
async function show() {
    const res = await fetch("/api/totals");
    const total = await res.text();
    $("#total").html(formatTotal(total));
}
