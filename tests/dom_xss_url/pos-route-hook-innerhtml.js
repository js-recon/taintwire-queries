// A minified route hook (no name left): the destructured query goes to an innerHTML prop.
import { u as h } from "./hooks.js";
function setup() {
    const { params: p, query: t } = h();
    return () => createVNode("div", { innerHTML: unref(t).message });
}
