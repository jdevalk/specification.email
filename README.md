# The Email Specification

[The Email Specification](https://specification.email) is a platform-agnostic, sourced checklist of what reliable email does: message format, authentication, deliverability, accessible content, client-safe rendering, privacy, internationalisation, lifecycle handling, security, and machine-readable automation.

It follows the product architecture of [The Website Specification](https://specification.website), adapted to the entire email delivery and rendering chain.

## One source, many outputs

Topic Markdown under `src/content/spec/` generates:

- browsable HTML topic and category pages;
- a social image per topic and category, built into `public/og/` and not committed;
- an interactive checklist that saves progress in the browser, and a Markdown download;
- per-topic Markdown alternates;
- category sitemaps, schema graph, schema map, RSS, and `llms.txt`;
- `llms-full.txt` and an OKF bundle;
- the Pagefind search index;
- a bundled manifest for the MCP and A2A Worker.

## Development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev             # site: http://localhost:31337
npm run mcp:dev         # MCP Worker: http://localhost:31338
npm run build
npm run check
npm run mcp:typecheck
npm run mcp:test
npm run mcp:dry-run
```

## Markdown for agents

Every topic has a Markdown copy at `/spec/<category>/<slug>.md`. A client that sends `Accept: text/markdown` to the normal URL gets the same file; `/` answers with `llms.txt` and `/checklist/` with `checklist.md`. `functions/_middleware.ts` does this, and `public/_routes.json` keeps Functions off every other path, so **a new Function needs its path added there**. Run `npm run test:markdown` after a build to test it.

## Analytics

Plausible runs only on `specification.email`, so local development and preview deployments do not generate pageviews. The shared layout loads `/js/script.js` and sends events to `/api/event`, following [Plausible's proxy setup](https://plausible.io/docs/proxy/guides/cloudflare).

Both routes are Cloudflare Pages Functions. The script proxy uses the site's `pa-I1I9vqcv36EL957gGy5_P.js` tracker and caches successful responses for one hour. The event proxy forwards the visitor IP and user agent, strips cookies and credentials, and never caches events. No additional bindings, secrets, or CSP changes are needed. Deploy the `functions` directory together with the site using the existing Pages deployment workflow.

## Diagnostics

Browser errors and 10% of page loads are reported to GlitchTip with `@sentry/browser` (`src/components/Diagnostics.astro`). The SDK sends envelopes to the same-origin tunnel `/api/diagnostics`, a Pages Function (`functions/api/diagnostics.ts`) that forwards one error or transaction per request to a fixed GlitchTip project. It enforces the site Origin, a 64 KB limit, 20 requests per minute per IP and 2,000 per day, using HMAC-hashed IPs in D1 that expire within minutes, and it scrubs user data, cookies, headers, bodies, and query strings.

Configuration lives in the Cloudflare Pages project, not in this repository:

| Name                               | Kind           | Purpose                                               |
| ---------------------------------- | -------------- | ----------------------------------------------------- |
| `PUBLIC_SENTRY_DSN`                | build variable | Enables the browser SDK; unset means no telemetry     |
| `PUBLIC_SENTRY_TRACES_SAMPLE_RATE` | build variable | Performance sampling, default `0.1`                   |
| `DIAGNOSTICS_ENABLED`              | variable       | `true` turns the tunnel on; anything else returns 404 |
| `GLITCHTIP_DSN`                    | secret         | The only upstream project the tunnel sends to         |
| `DIAGNOSTICS_HASH_SALT`            | secret         | HMAC key for rate-limit IP hashes                     |
| `DIAGNOSTICS_DB`                   | D1 binding     | Rate-limit counters; if unavailable, nothing is sent  |

Run `npm run functions:typecheck` and `npm run diagnostics:test` (end-to-end against a mock upstream; takes about three minutes) after changing the tunnel.

## Checklist exports

Both specification.website and specification.email publish the same versioned format at `/export/v1/checklist.json` and `/export/v1/checklist.csv`. These files contain the full published checklist in page order. Browser progress stays private.

JSON contains `version` (1), `title`, `url`, `license`, `updated` (the newest item date), `count`, `categories` and `items`. Each category has an `id`, `title`, `summary` and `url`.

| Item field and CSV column | Meaning                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------ |
| `id`                      | Topic slug. Pair it with the site origin when combining exports.                     |
| `title`                   | Topic title                                                                          |
| `category`                | Category ID                                                                          |
| `status`                  | `required`, `recommended`, `optional` or `avoid`                                     |
| `summary`                 | Short description                                                                    |
| `url`                     | Absolute HTML URL                                                                    |
| `markdown`                | Absolute Markdown URL                                                                |
| `updated`                 | YYYY-MM-DD. A missing date is null in JSON and empty in CSV.                         |
| `sources`                 | Objects with title, URL and nullable publisher in JSON. Space-separated URLs in CSV. |
| `related`                 | Array of topic IDs in JSON. Space-separated IDs in CSV.                              |

CSV uses UTF-8, a header row, quoted fields and CRLF line endings. Read columns by name. New columns may be appended within v1. Breaking changes require a new versioned path.

## Privacy page

`src/pages/privacy/index.astro` describes what the site collects, forwards, and stores in the browser. Update it, and its date, in the same pull request as any change to analytics, diagnostics, logging, or browser storage.

## MCP tools

The stateless, read-only Worker exposes `search`, `list_topics`, `get_topic`, `get_checklist`, `get_categories`, and `get_changes`, plus an `audit_email` prompt. Its production endpoint is configured as `https://mcp.specification.email/mcp`.

## Adding a topic

1. Pick a category under `src/content/spec/`.
2. Copy an existing Markdown file.
3. Set title, summary, status, order, related slugs, and at least one authoritative source.
4. Use the standard sections: What it is, Why it matters, How to implement, Common mistakes, Verification.
5. Add a changelog entry for material additions or status changes.

## Licence

Code is available under the MIT licence. Specification content is available under CC BY 4.0.
