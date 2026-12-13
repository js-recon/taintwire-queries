// A component runtime stores the component's state on the instance: instance.data is a plain field, not a link.
function reactive(target) {
    return new Proxy({ value: target }, {});
}
function applyOptions(instance, initial) {
    instance.data = reactive(initial);
}
const route = location.pathname + location.search + location.hash;
applyOptions({ proxy: {} }, route);
const instance = {};
instance.data = reactive(location.search);
