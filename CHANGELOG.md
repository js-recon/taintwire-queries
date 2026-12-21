# Changelog

## 0.2.4 - 2026-12-21

### Changed

- Use taintwire 0.2.0-alpha.10. URL confinement checks can follow helpers that return an unchanged parameter or a falsy value.

### Fixed

- Reduce false positives in HTML response, message, storage, navigation, password exposure, and randomness rules by distinguishing confined values and harmless cases.
- Refine selectors for response reads, message listeners, DOM properties, and dynamically created elements.

### Performance

- Break response, guard, and confinement queries into smaller matches to avoid repeated or broad graph scans.

## 0.2.3 - 2026-12-13

### Fixed

- Improve coverage for router query sources, navigation sinks, cookie writes, and the browser's global `name`.
- Distinguish HTML insertion from jQuery text insertion and improve response-body source tracking when bindings are reassigned.
- Refine insecure randomness detection for secret-bearing headers and cover nonsecret idempotency headers in tests.
- Classify message-origin allowlist guards according to which branch reaches the handler.

## 0.2.2 - 2026-12-13

### Added

- Barriers: interceptor and confinement rows return a `barrier` reason when they fully restrict the value at that sink. The policy lives in `lib/barriers.pgq`. On a resource URL (`src`, `data`, a computed attribute name) only the fragment is a barrier. Sanitizers are barriers only for number builtins, a full HTML sanitizer before an HTML sink, a complete regex escape before a regex sink, fixed alternatives and a strict allowlist. Guards, checks, `message-auth` and URL encoding stay annotations. js-recon hides findings with a barrier row from the console.
- Interceptors report every guard around the sink: `gate` for a guard with no tainted value (a feature flag, a user-agent test) and `message-auth` for `e.origin`/`e.source` reads, a compared per-instance key, or the event passed to a predicate.
- Allowlist-reset sanitizer (`check(x) || (x = "default")`), and sanitizers reached through arrow wrappers and two-level wrapper calls.
- `host` confinement (`hostConfinements`): the page's own `location.hostname`/`host`/`origin`, used by `dom_xss_url`. `storage_url` gets confinements.

### Changed

- Confinement lists (`confinements`, `selectorConfinements`, `messageConfinements`) are functions that take the rule's barrier kinds, such as `confinements(NAVIGATION)`. Packs that spread them as arrays must call them.
- Uses taintwire 0.2.0-alpha.9, which adds the `barrier` column (`taintwire.yml` `dev: false`). The development tree overrides `tar` to 8.1.8 (`GHSA-25mm-r35j-6hgm`).

### Fixed

- The IE-only exclusion took over 20 minutes per finding on a 60 MB graph; it now joins the test by offsets (about 0.3 s). Guard and message-auth queries use node labels and offset joins to avoid whole-graph scans.
- `dom_clobbering_sanitizer` no longer reports a sanitizer that removes a tag list including `form` before its attribute loop.
- `prototype_pollution_url` requires the lodash-set cursor walk on one binding; `json_injection_url` no longer reports the raw page URL put into a JSON template.
- The `host` confinement rejects a call holding a path node (a split or decode of the page URL).
- Refined timer, sanitizer and navigation sinks.

## 0.2.1 - 2026-11-29

### Added

- Identify sanitizer interceptors on the source-to-sink path and recognize worker message listeners and constant computed keys.
- Recognize named constants, raw search and hash values behind names or ternaries, and own-origin postMessage targets as confinements.

### Fixed

- Exclude legacy-browser fallbacks, IE-only branches and uncalled `.load(url)` paths from applicable findings.
- Refine receiver and key types for router matches and prototype pollution, and require sanitizer attribute removal to occur in the attribute loop.
- Use taintwire 0.2.0-alpha.8 for path-aware interceptors, exclusions and improved reaching definitions.

## 0.2.0 - 2026-11-26

### Added

- Interceptors (`lib/interceptors.pgq`): each finding of a taint rule lists the conditions a payload must pass before the sink (guards and the checks inside them).
- Confinements: each finding lists the fixed structure around the tainted value, such as a same-origin path, a query string, a selector prefix, or a sink API that confines its argument.
- New rule `dom_clobbering_sanitizer`: an HTML sanitizer filters attributes through `node.attributes`, which a named form control can clobber.
- New rule `innerhtml_detached_decode`: tags are stripped or entities decoded through a detached element's `innerHTML`.
- New rule `jquery_selector_url`, plus jQuery insertion sinks, jQuery message listeners and `obj[k].apply` dispatch.
- `storage_url` also reports the whole page URL written raw to `document.cookie`.
- `new URL(location)`, `new URLSearchParams(location)` and regex parts of the whole page URL are URL sources.

### Fixed

- `innerhtml_detached_decode` needs a source now. The value written to the element's `innerHTML` must come from the URL, `window.name`, a postMessage, an HTTP response or storage, so the rule also gets interceptors. The rule also requires two more things:
    - The text must be read back. A `d.textContent = ...` write, such as the one in the other branch of Next.js `head-manager`'s `reactElementToDOM`, doesn't count.
    - The element must stay detached. An element passed to `appendChild`, `insertBefore`, `append`, `prepend`, `replaceWith`, `before`, `after`, `replaceChildren` or jQuery's `appendTo`/`prependTo`/`insertAfter` is not reported. `next/script` is one example.

  In an in-the-wild run this rule had 561 findings, all false positives.
- `dom_clobbering_sanitizer` only reports nodes of a tree parsed from markup. That means the flow must start at one of these:
    - an element whose `innerHTML` gets a non-literal;
    - `parseFromString`;
    - `createHTMLDocument`;
    - a `<template>`'s `content`;
    - the parameter of a same-file method that one of these is passed to, as in HTMLJanitor's `this._sanitize(sandbox, root)`.

  The flow reaches the node itself, or what it is iterated from (`for…of`, `.forEach`, `Array.prototype.forEach.call`). Hydration (Svelte `claim_element`, Preact), a library's own elements (SweetAlert2, Cloudflare Rocket Loader) and other non-parsed nodes are no longer reported. The rule also skips two more cases:
    - `x.attributes.<name>` other than `length`/`item`/`getNamedItem`, which is not a `NamedNodeMap` (`r.attributes.tokens`);
    - a sanitizer that removes a disallowed node itself (`x.remove()`, `x.parentNode.removeChild(x)`) when nothing in the file allows `form` (Bootstrap 3/4/5 `sanitizeHtml`).

  In an in-the-wild run this rule had 170 findings, all false positives.
- WebSocket, EventSource and BroadcastChannel `onmessage` handlers are not postMessage sources.
- `prototype_pollution_url` matches the cursor-walk sink `cur = cur[key] = v` (jQuery deparam).

## 0.1.0 - 2026-11-18

Initial release.
