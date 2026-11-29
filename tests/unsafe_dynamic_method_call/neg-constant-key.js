// Obfuscator-style constant keys: a sequence ending in an array literal index, or a literal.
var x = location.hash;
var api = { go: function () {}, run: function () {} };
api[(l = ["go", 30, "run"], l)[0]](x);
api[(x, "run")](x);
