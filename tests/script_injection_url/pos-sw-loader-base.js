// An AMD-style loader as a service-worker build tool generates it: each dependency is a file name fixed in the
// build, resolved against the loader's own URL, then loaded with a <script> or importScripts.
if (!self.define) {
    let current,
        registry = {};
    const load = (name, base) => (
        (name = new URL(name + ".js", base).href),
        registry[name] ||
            new Promise((done) => {
                if ("document" in self) {
                    const s = document.createElement("script");
                    ((s.src = name), (s.onload = done), document.head.appendChild(s));
                } else ((current = name), importScripts(name), done());
            }).then(() => registry[name])
    );
    self.define = (deps, factory) => {
        const uri = current || ("document" in self ? document.currentScript.src : "") || location.href;
        if (registry[uri]) return;
        const exports = {};
        const require = (d) => load(d, uri);
        registry[uri] = Promise.all(deps.map((d) => require(d))).then((mods) => (factory(...mods), exports));
    };
}
define(["./runtime-core"], function (core) {
    core.start();
});
