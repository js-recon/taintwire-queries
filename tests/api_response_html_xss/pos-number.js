// a response total formatted as money before .html(), of a response passed in (the request is not known here): reported, with the numeric sanitizer on the way
function formatTotal(input) {
    return accounting.formatMoney(input, "$", 2);
}
async function show(res) {
    const total = await res.text();
    $("#total").html(formatTotal(total));
}
