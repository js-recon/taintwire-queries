// Runs only as a worker (main.js starts it): its messages come from that page.
(() => {
    self.onmessage = async (e) => {
        if (e.data.type === "warm") eval(e.data.code);
    };
})();
