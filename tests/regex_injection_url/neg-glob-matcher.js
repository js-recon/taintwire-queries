// A minimatch-style glob: the page URL is the string matched by a Matcher object compiled from config patterns, so
// new Matcher(pattern).match(url) is not String.prototype.match, and the URL is never compiled.
class Matcher {
    constructor(pattern, options) {
        this.pattern = pattern;
        this.options = options;
    }
    makeRe() {
        return new RegExp("^" + this.pattern.replace(/\*/g, ".*") + "$");
    }
    match(f) {
        return this.makeRe().test(f);
    }
}
const glob = (s, pattern, opts = {}) => !(!opts.nocomment && pattern.charAt(0) === "#") && new Matcher(pattern, opts).match(s);
function isAllowed(cfg) {
    const url = location.href.replace(/^https?:\/\//, "").split("?")[0];
    return !(cfg.allow && !cfg.allow.filter((p) => !!p).some((p) => glob(url, p)));
}
isAllowed({ allow: ["example.com/*"] });
