# CLAUDE.md

Guidance for AI agents working on this repository. It describes how things work today. The content rules are in [CONTRIBUTING.md](CONTRIBUTING.md); setup, analytics and diagnostics are in [README.md](README.md).

## What this is

The source of [specification.email](https://specification.email), a platform-agnostic specification of what good email does. It is a static Astro site on Cloudflare Pages, plus a separate Cloudflare Worker in `mcp/`. Code is MIT, content is CC BY 4.0. Its sibling is specification.website; the two share an architecture, not all of their features.

## One source of truth

Topics are Markdown files at `src/content/spec/<category>/<slug>.md`. These outputs are generated from them, so never edit them by hand:

| Output                                                                         | Built by                             |
| ------------------------------------------------------------------------------ | ------------------------------------ |
| Topic, category, index and checklist pages, and the topic counts on them       | `src/pages/`                         |
| `/spec/<category>/<slug>.md` and `/checklist.md`                               | `src/pages/`                         |
| `/export/v1/checklist.json` and `/export/v1/checklist.csv`                     | `src/pages/export/`                  |
| `/.well-known/api-catalog`                                                     | `src/pages/.well-known/`             |
| Sitemaps, `/schema/spec.json`, `/schemamap.xml` and `/webmcp-manifest.json`    | `src/pages/`                         |
| `/webmcp.js`                                                                   | `src/lib/webmcp.ts`                  |
| `/llms.txt` (`public/llms.txt` is only a placeholder)                          | the SEO plugin in `astro.config.mjs` |
| `/llms-full.txt`, `/okf/` and `/okf.tar.gz`                                    | `scripts/build-knowledge.mjs`        |
| The search index                                                               | Pagefind, in `npm run build`         |
| `mcp/src/data.json`, the Worker's copy of the content (not tracked)            | `mcp/scripts/build-data.mjs`         |
| Icons and `public/og-default.jpg` (tracked, so a build can leave them changed) | `scripts/generate-assets.mjs`        |

These are written by hand:

- `src/content/changelog/`: dated entries, which feed `/changelog/` and `/rss.xml`.
- `src/content/considered/`: technologies that were evaluated and left out, with a reason and, where given, what would change the decision.
- `public/.well-known/` (the api-catalog is generated, see above) and `public/_headers`.
- The MCP tool list, which appears in `mcp/src/tools.ts`, `src/pages/mcp/index.astro`, `README.md` and `mcp/README.md`.
- The list of standalone pages in `src/pages/sitemap-pages.xml.ts`.

## Adding or changing a topic

The front matter schema is in `src/content.config.ts`. Beyond the steps in the README:

- `category` matches the directory the file is in; the URL uses `category`. A new category has to be added to both `src/data/categories.json` and the schema.
- Slugs are unique across all categories. `relatedSlugs` must name existing topics and not the topic itself. The build fails otherwise.
- At least one source is mandatory, or the build fails.
- Links between topics are root-relative, with the target's own category: `/spec/<category>/<slug>/`. The build warns about broken internal links but does not fail.
- `updated` and changelog dates are quoted `"YYYY-MM-DD"` strings.

Status is part of the content, not decoration. The [contribute page](src/pages/contribute/index.astro) defines the levels: **required** means mail breaks or excludes people without it, **recommended** means a modern sender should do it, **optional** means it depends, and **avoid** means it is outdated or harmful.

A material content change needs a changelog entry in `src/content/changelog/<YYYY-MM-DD>-<slug>.md`, with a `title`, `date`, `type` (`added`, `changed`, `status` or `removed`), `relatedSlugs` and a short body that links the topics concerned. Date the entry the day it merges, not the day it was written, and re-date it if the merge slips.

Content is written in British English: "internationalisation", and "licence" for the noun.

## Checks

CI (`.github/workflows/ci.yml`) runs these, in this order:

```sh
npm run format:check       # npm run format fixes it
npm run check
npm run functions:typecheck
npm run build              # ends with scripts/check-export.mjs, then test:csp as postbuild
npm run test:webmcp        # reads dist/, so build first
npm run mcp:typecheck
npm run mcp:dry-run
```

There is no linter and no pre-commit hook. A second workflow, `link-check.yml`, checks external links on pushes that touch content or pages, and weekly. After changing the diagnostics tunnel, also run `npm run diagnostics:test`, which takes about three minutes and is not in CI.

If you change a WebMCP tool in `src/lib/webmcp.ts`, run `npm run build` and then `npm run webmcp:schema` to refresh `webmcp.schema.json`.

## Deployment

Cloudflare Pages builds the site through its GitHub integration. Nothing in this repository deploys the Worker: `npm run deploy --workspace mcp` is a manual step (see [mcp/README.md](mcp/README.md)). Its content is bundled at build time, so MCP answers do not include a merged change until someone deploys it.
