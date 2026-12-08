---
title: "Search works again: allow Pagefind WASM in the CSP"
date: "2026-12-08"
type: changed
relatedSlugs: []
---

Search was broken: the Content Security Policy blocked Pagefind from compiling its WebAssembly module, so every search failed with a console error. The policy now allows `wasm-unsafe-eval` in `script-src`, the narrow permission WebAssembly needs, matching specification.website. (Issue #5.)
