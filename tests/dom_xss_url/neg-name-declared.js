// A declared `name`, a member .name, an object key name, and a called query function are not sources.
function a(name) { el.innerHTML = name; }
function b(o) { el.innerHTML = o.name; }
var c = { name: "x" };
el.innerHTML = c.name;
function d() {
    const { query: q } = useClient();
    el.innerHTML = q({ id: 1 });
}
