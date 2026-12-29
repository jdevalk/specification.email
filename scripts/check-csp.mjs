// Checks the built site against the Content-Security-Policy in public/_headers.
// script-src allows inline scripts by hash, not 'unsafe-inline', so every
// inline <script> in dist/ needs its sha256 listed, and inline event handlers
// and javascript: URLs are not allowed at all. Run after `npm run build`.
// Usage: npm run test:csp
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");

function cspFor(path) {
  const lines = readFileSync(join(root, "public", "_headers"), "utf8").split("\n");
  let inBlock = false;
  for (const line of lines) {
    if (!line.trim()) continue;
    if (!/^\s/.test(line)) inBlock = line.trim() === path;
    else if (inBlock && /^\s*Content-Security-Policy:/i.test(line))
      return line.split(":").slice(1).join(":").trim();
  }
  throw new Error(`No Content-Security-Policy for ${path} in public/_headers`);
}

function* htmlFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith(".html")) yield path;
  }
}

const policy = cspFor("/*");
const scriptSrc = policy
  .split(";")
  .map((directive) => directive.trim().split(/\s+/))
  .find(([name]) => name === "script-src");
if (!scriptSrc) throw new Error("The CSP has no script-src directive");

const errors = [];
if (scriptSrc.includes("'unsafe-inline'"))
  errors.push("script-src must not contain 'unsafe-inline'; list inline scripts by hash");
const allowed = new Set(
  scriptSrc.filter((token) => token.startsWith("'sha256-")).map((t) => t.slice(1, -1)),
);

const JS_TYPES = new Set(["", "module", "text/javascript", "application/javascript"]);
const used = new Set();
const missing = new Map();
let pages = 0;

for (const file of htmlFiles(dist)) {
  pages++;
  const html = readFileSync(file, "utf8");
  const page = relative(dist, file);

  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/(?:^|\s)src\s*=/i.test(attrs)) continue;
    const type = (
      attrs.match(/(?:^|\s)type\s*=\s*["']?([^"'\s>]+)/i)?.[1] ?? ""
    ).toLowerCase();
    if (!JS_TYPES.has(type)) continue; // data blocks such as application/ld+json
    const hash = `sha256-${createHash("sha256").update(body, "utf8").digest("base64")}`;
    used.add(hash);
    if (!allowed.has(hash)) {
      if (!missing.has(hash))
        missing.set(hash, { page, preview: body.trim().slice(0, 80) });
    }
  }

  for (const [handler] of html.matchAll(/<[a-z][^<>]*?\son[a-z]+\s*=/gi))
    errors.push(`${page}: inline event handler ${handler.trim().slice(0, 80)}…`);
  for (const [url] of html.matchAll(
    /\s(?:href|src|action|formaction)\s*=\s*["']?\s*javascript:/gi,
  ))
    errors.push(`${page}: javascript: URL in ${url.trim()}`);
}

for (const [hash, { page, preview }] of missing)
  errors.push(
    `${page}: inline script not allowed by the CSP. Add '${hash}' to script-src in public/_headers.\n    ${JSON.stringify(preview)}`,
  );

const unused = [...allowed].filter((hash) => !used.has(hash));
for (const hash of unused)
  console.warn(`warning: '${hash}' in script-src matches no inline script; remove it`);

if (!pages) errors.push("No HTML found in dist/. Run npm run build first.");

if (errors.length) {
  for (const error of errors) console.error(`✗ ${error}`);
  process.exit(1);
}
console.log(`✓ CSP covers every inline script on ${pages} pages (${used.size} hashes)`);
