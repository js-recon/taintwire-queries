function makeCode(value) {
    return value;
}
setTimeout(makeCode(location.hash.slice(1)), 10);
