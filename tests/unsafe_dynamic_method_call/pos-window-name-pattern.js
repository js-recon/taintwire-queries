// A pattern that reads window.name.
function start() {
    const { name } = window;
    actions[name]();
}
start();
