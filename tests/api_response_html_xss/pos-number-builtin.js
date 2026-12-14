// a response count through Number() before .html(), of a response passed in (the request is not known here): reported, and Number is a barrier (unlike a formatter, whose
// format argument may be the tainted one)
async function show(res) {
    const count = await res.text();
    $("#count").html(Number(count));
}
