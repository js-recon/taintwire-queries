// location.host followed by more text is another host: not a pinned target.
window.parent.postMessage(location.hash, "https://" + location.host + ".cdn.example");
