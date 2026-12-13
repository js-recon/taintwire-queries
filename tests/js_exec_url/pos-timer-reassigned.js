function schedule() {
    let task = () => {};
    task = location.hash.slice(1);
    setTimeout(task, 10);
}
schedule();
