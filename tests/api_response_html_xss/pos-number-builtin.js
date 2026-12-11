// a response count through Number() before .html(): reported, and Number is a barrier (unlike a formatter, whose
// format argument may be the tainted one)
async function show() {
    const res = await fetch("/api/count");
    const count = await res.text();
    $("#count").html(Number(count));
}
