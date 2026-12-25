// Run after building: request the built site through `wrangler pages dev`, which
// applies functions/, _routes.json and _headers, and check what each Accept
// header gets back. Usage: npm run test:markdown
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const PORT = 8791;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const TOPIC = "/spec/authentication/dmarc-policy/";
const BROWSER = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
const file = (path) => readFileSync(`${root}/dist${path}`, "utf8");
const get = (path, accept, init = {}) =>
  fetch(ORIGIN + path, {
    redirect: "manual",
    ...init,
    headers: { Accept: accept, ...init.headers },
  });

let server;
before(async () => {
  server = spawn(
    "npx",
    [
      ...["wrangler", "pages", "dev", "dist", "--ip", "127.0.0.1"],
      ...["--port", String(PORT), "--compatibility-date", "2026-08-20"],
    ],
    { cwd: root, stdio: "ignore", detached: true },
  );
  for (let i = 0; i < 120; i++) {
    try {
      if ((await fetch(ORIGIN)).ok) return;
    } catch {
      // Not up yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("wrangler pages dev did not start");
});
after(() => process.kill(-server.pid));

for (const [path, markdown] of [
  [TOPIC, "/spec/authentication/dmarc-policy.md"],
  ["/checklist/", "/checklist.md"],
  ["/", "/llms.txt"],
]) {
  test(`${path} negotiates between HTML and ${markdown}`, async () => {
    const md = await get(path, "text/markdown, text/html;q=0.9, */*;q=0.8");
    assert.equal(md.status, 200);
    assert.equal(md.headers.get("content-type"), "text/markdown; charset=utf-8");
    assert.equal(md.headers.get("content-location"), markdown);
    assert.match(md.headers.get("vary"), /\bAccept\b(?!-)/);
    assert.equal(md.headers.get("x-content-type-options"), "nosniff");
    assert.equal(await md.text(), file(markdown));

    for (const accept of [BROWSER, "*/*", "text/html, text/markdown;q=0.5"]) {
      const html = await get(path, accept);
      assert.equal(html.status, 200);
      assert.match(html.headers.get("content-type"), /^text\/html/, accept);
      assert.match(html.headers.get("vary"), /\bAccept\b(?!-)/);
      assert.ok(html.headers.get("content-security-policy"));
      assert.equal(await html.text(), file(`${path}index.html`));
    }
  });
}

test("text/markdown;q=0 is a refusal", async () => {
  const response = await get(TOPIC, "text/markdown;q=0, */*");
  assert.match(response.headers.get("content-type"), /^text\/html/);
});

test("HEAD and revalidation work for the Markdown representation", async () => {
  const head = await get(TOPIC, "text/markdown", { method: "HEAD" });
  assert.equal(head.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.equal(await head.text(), "");
  const etag = head.headers.get("etag");
  assert.ok(etag);
  const again = await get(TOPIC, "text/markdown", { headers: { "If-None-Match": etag } });
  assert.equal(again.status, 304);
  assert.match(again.headers.get("vary"), /\bAccept\b(?!-)/);
});

test("other paths are left alone", async () => {
  const missing = await get("/spec/authentication/no-such-topic/", "text/markdown");
  assert.equal(missing.status, 404);
  assert.match(missing.headers.get("content-type"), /^text\/html/);
  const category = await get("/spec/authentication/", "text/markdown");
  assert.match(category.headers.get("content-type"), /^text\/html/);
  assert.equal((await get("/checklist", "*/*")).status, 301);
  // Existing Functions must still be routed: a static 404 or 405 would differ.
  const event = await get("/api/event", "*/*");
  assert.equal(event.status, 405);
  assert.equal(event.headers.get("allow"), "POST");
});

test("pages with a Markdown copy link to it", () => {
  const link = (path) =>
    file(`${path}index.html`).match(/<link[^>]*type="text\/markdown"[^>]*>/)?.[0] ?? "";
  assert.match(link(TOPIC), /href="\/spec\/authentication\/dmarc-policy\.md"/);
  assert.match(link("/checklist/"), /href="\/checklist\.md"/);
  assert.equal(link("/about/"), "");
});
