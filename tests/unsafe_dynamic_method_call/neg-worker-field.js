// A decoder pool: each entry keeps its own Worker in a field and dispatches the replies to the pending request.
function makeEntry(url) {
    var entry = { object: new Worker(url), pending: 0, requests: {} };
    entry.object.onmessage = function (e) {
        var d = e.data;
        entry.pending -= d.count;
        entry.requests[d.id][d.action](d.value);
        delete entry.requests[d.id];
    };
    return entry;
}
makeEntry("/decoder.js");
