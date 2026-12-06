function synchronize() {
    var callback = localStorage.getItem('key');
    var callback = function () { console.log('changed'); };
    setTimeout(callback, 10);
}
synchronize();
