// A function body turned into a Blob worker: its onmessage dispatches on the page's own requests.
var Factory = function (self) {
    self.onmessage = function (e) {
        handlers[e.data.action](e.data);
    };
    var handlers = {
        push: function (d) { self.postMessage({ action: "pushed", id: d.id }); },
    };
};
new Worker(URL.createObjectURL(new Blob(["(" + Factory.toString() + ")(self)"])));
