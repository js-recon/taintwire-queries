// In a plain function called without a receiver, this is the window.
function go() {
    this.location = decodeURIComponent(location.hash.slice(1));
}
go();
