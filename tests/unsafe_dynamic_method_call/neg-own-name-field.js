// `name` is a field of the resolver or of a component's props here, not window.name.
class Resolver {
    measure() {
        const { element, keyframes, name } = this;
        if (!element) return;
        this.origin = readers[name](element, keyframes);
    }
}
const Field = ({ name, value }) => formatters[name](value);
