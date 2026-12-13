const patterns = [/safe/];
patterns.some(function (pattern) {
    pattern = location.href.match(pattern);
    return pattern !== null;
});
