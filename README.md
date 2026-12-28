# taintwire-queries

PookieGraph query files (`.pgq`) for [taintwire](https://taintwire.js-recon.io): Cypher selectors and rules that find client-side vulnerabilities in JavaScript bundles.

```bash
js-recon taintwire build -d output/example.com -o example.pg
js-recon taintwire analyze -g example.pg -q taintwire-queries/rules
```

## Layout

| Path | What's there |
| --- | --- |
| `lib/pga.pgq` | PookieGraph aliases: short names for the Cypher fragments queries repeat (`${pga.callee}`, `${pga.methodCall()}`, `${pga.ret("p.name")}`, ...) |
| `lib/sinks.pgq` | Sink queries shared by two or more rules, as lists to spread into `cypher:`: `htmlSinks`, `scriptSinks`, `storageSinks`, `navigationSinks`, ... |
| `lib/sources.pgq` | Taint sources shared by the rules: URL reads, `window.name`, response bodies, stored values, `Math.random()`, ... |
| `lib/postmessage.pgq` | Message listeners and their `event.data` reads, chained with `uses` |
| `lib/interceptors.pgq` | What could stop a value at a sink: the conditions the tainted value must pass (enclosing `if`/ternary, `&&`/`\|\|`, early `return`) and the checks inside them (`indexOf`, `startsWith`, regex tests, ...), guards that hold no tainted value (`gate`), `e.origin`/`e.source` or per-instance key checks (`message-auth`), and the sanitizers the value passes on its way (`sanitizer`: a number, also through wrapper functions, HTML-escaped, URL-encoded, regex-escaped, fixed alternatives, `allowlisted, else <default>`). Some guards are a barrier and are listed only by the rules that need them: `fixedValue` (the stored value equals a fixed string), `validJson` (the json2 validator before `eval`), `hashIsNoHtml` (`location.hash` behind a "starts with `<`" test), `serverOnly` (`window` is undefined) and `ownKeyReset`. Every rule's sink lists them in `interceptors`; `annotationInterceptors` is the same list without barriers, for rules a sanitizer can't make safe. |
| `lib/env.pgq` | Flows that can't run, listed in `exclusions`: a sink only in a fallback for browsers without a standard feature, only under an old-IE test, or inside a `.load(url)` implementation nothing calls with a URL. A row drops the finding. |
| `lib/confinements.pgq` | How a value ends up in a sink: a same-origin `path`, the `query` or `fragment`, a fixed `origin`, a jQuery `selector` that can't start with `<`, a `sink` API that confines it (`history.pushState`/`replaceState`, `postMessage` to a pinned origin), the page's own `host` (`hostConfinements`), or an `image` element (`imageConfinements`). For navigation and link sinks also the raw `location.search` / `location.hash` and the result of a path helper (`linkConfinements`). The lists are functions that take the barrier kinds for the rule, such as `confinements(NAVIGATION)`. Listed in `confinements` on the URL, request, jQuery selector and postMessage sinks. |
| `lib/barriers.pgq` | Which interceptor and confinement rows are a `barrier` (fully restrict the value at that sink) and why: the kind groups per sink (`NAVIGATION`, `RESOURCE`, `REQUEST`, ...), resource sinks where only `fragment` is a barrier, and what is never a barrier. js-recon hides findings with a barrier row from the console. `NOTE` holds the reasons for a row's `note`: why a finding might be a false positive without a proof, so it stays reported. |
| `taintwire.yml` | The taintwire engine the pack is pinned to, and whether it needs taintwire's dev branch (see [Which taintwire](#which-taintwire)). `scripts/taintwire.mjs` reads it. |
| `rules/<id>.pgq` | One rule per file. Each file exports its sink selector as `sink`, and the rule as its default export. |
| `tests/<id>/pos.js`, `neg.js` | A snippet the rule must report, and one it must not. Extra cases go in `pos-<case>.js` and `neg-<case>.js`. |
| `tests/<id>/<case>.expect.json` | Optional: the exact `"kind: text"` interceptor lines that case's findings must carry, such as `"if: must be true"`. Interceptors run only in cases that have one. |
| `tests/<id>/<case>.confine.json` | The same for confinements, such as `"path: after \"/login?next=\""`. Confinements run only in cases that have one. |

The 31 rules started as the taintwire rules of [js-recon-rules](https://github.com/js-recon/js-recon-rules), with the same queries.

## Writing a rule

A `.pgq` file is TypeScript. Import types with `import type`, and other `.pgq` files with a relative path:

```ts
import type { PGRule, PGSelector } from "@js-recon/taintwire";
import { pga } from "../lib/pga.pgq";
import { urlRead } from "../lib/sources.pgq";
import { storageSinks } from "../lib/sinks.pgq";

export const sink: PGSelector = {
    from: urlRead,
    cypher: [
        // fn(v): pga.call() binds the call c and the function name f
        { query: `MATCH ${pga.call()}, (c)${pga.arguments("a")}(n)
WHERE f.name = 'eval' AND a.idx = 0 AND NOT n.type IN ${pga.literals}
${pga.ret("f.name")}` },
        ...storageSinks, // and every shared storage sink
    ],
};

export default {
    id: "my_rule",
    name: "URL value reaches eval() or storage",
    severity: "high",
    message: "URL value reaches eval() or storage",
    return: [sink],
} satisfies PGRule;
```

[PookieGraph aliases (pga)](https://taintwire.js-recon.io/next/api/pga) lists every alias and sink set. See [Query files (pgq)](https://taintwire.js-recon.io/next/api/pgq) for the format and the sandbox the files run in. Add `tests/<id>/pos.js` and `neg.js`, then run:

```bash
npm install
npm test            # every rule
npm test -- my_rule # one rule
js-recon taintwire validate -q .
```

`npm test` needs Node.js 22.18 or newer. `.vscode/settings.json` makes VS Code treat `.pgq` as TypeScript.

## Which taintwire

[`taintwire.yml`](taintwire.yml) says which engine the pack runs on: `version` is the released `@js-recon/taintwire` it is pinned to (the same as the devDependency in `package.json`), and `dev: true` means the rules already use engine features that are only on taintwire's `branch` (usually `dev`). CI follows it: with `dev: false` it tests against the npm release, with `dev: true` it builds taintwire from that branch and links it (`node scripts/taintwire.mjs --setup`). Locally, `node scripts/taintwire.mjs` prints the config and the engine in use; with `dev: true`, link a checkout of taintwire's branch (`npm install ../taintwire`, after `npm run build` there).

When a taintwire release ships the features, set `dev: false`, raise `version` and the devDependency together, and release the pack.
