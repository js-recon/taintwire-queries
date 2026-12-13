const factory = { bind(value) { return value; } };
setTimeout(factory.bind(location.hash.slice(1)), 10);
