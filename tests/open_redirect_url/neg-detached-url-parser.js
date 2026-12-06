function hostname(value) {
    const anchor = document.createElement('a');
    anchor.href = value;
    return anchor.hostname;
}
console.log(hostname(location.hash.slice(1)));
