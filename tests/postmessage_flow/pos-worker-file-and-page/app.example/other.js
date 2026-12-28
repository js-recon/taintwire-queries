// No other file starts this script as a worker, so self may be a window.
self.onmessage = (e) => {
    eval(e.data.code);
};
