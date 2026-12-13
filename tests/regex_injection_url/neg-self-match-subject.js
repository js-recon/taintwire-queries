// The page URL matched against a list of config regexes: the callback parameter (a config regex) is reassigned to
// the match() result, and the URL is the receiver, not the pattern.
var matchesAny = function (cfg, url) {
    return url
        ? cfg.patterns.some(function (c) {
              c = url.match(c);
              return c == null ? false : c.length >= 1;
          })
        : false;
};
[{ patterns: [/^https:\/\/example\.com\//] }].some(function (cfg) {
    return matchesAny(cfg, window.top.location.href);
});
