// Run after building: checks dist/okf/ against the conformance rules in section 11 of
// the OKF 0.2 specification, plus the promises our own index and links make.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const dist = fileURLToPath(new URL("../dist", import.meta.url));
const okf = join(dist, "okf");
const files = readdirSync(okf, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name).slice(okf.length + 1))
  .sort();
const read = (path) => readFileSync(join(okf, path), "utf8");
const isReserved = (path) => ["index.md", "log.md"].includes(basename(path));
const concepts = files.filter((path) => !isReserved(path));
const frontmatter = (path) => {
  const match = read(path).match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(match, `${path} has front matter`);
  return parseYaml(match[1]);
};
const resolves = (from, target) =>
  existsSync(target.startsWith("/") ? join(okf, target) : join(okf, dirname(from), target));

test("every concept has parseable front matter with a type", () => {
  assert.ok(concepts.length > 0);
  for (const path of concepts) {
    assert.ok(path.endsWith(".md"), path);
    assert.ok(frontmatter(path).type, path);
  }
});

test("status holds an OKF lifecycle value or is absent", () => {
  for (const path of concepts)
    assert.ok(
      [undefined, "draft", "stable", "deprecated"].includes(frontmatter(path).status),
      path,
    );
});

test("every topic is a concept with sources mirrored in the bundle", () => {
  const { pages } = JSON.parse(readFileSync(join(dist, "webmcp-manifest.json"), "utf8"));
  const topics = concepts.filter((path) => path.startsWith("spec/"));
  assert.deepEqual(
    topics,
    pages.map((page) => `spec/${page.category}/${page.slug}.md`).sort(),
  );
  for (const path of topics) {
    const { sources } = frontmatter(path);
    assert.ok(sources.length > 0, path);
    for (const source of sources) {
      assert.ok(source.resource, path);
      assert.ok(resolves(path, source.mirror), `${path}: ${source.mirror}`);
    }
  }
});

test("only the root index has front matter, and only okf_version", () => {
  assert.deepEqual(frontmatter("index.md"), { okf_version: "0.2" });
  for (const path of files.filter(isReserved))
    if (path !== "index.md") assert.ok(!read(path).startsWith("---"), path);
});

test("log.md is grouped by ISO date, newest first", () => {
  const dates = [...read("log.md").matchAll(/^## (.*)$/gm)].map(([, date]) => date);
  assert.ok(dates.length > 0);
  for (const date of dates) assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(dates, [...new Set(dates)].sort().reverse());
});

test("every link to a file in the bundle resolves", () => {
  for (const path of files)
    for (const [, target] of read(path).matchAll(/\]\(([^)#\s]+)/g))
      if (!/^[a-z]+:/i.test(target))
        assert.ok(resolves(path, target), `${path}: ${target}`);
});

test("every concept is listed in its directory's index", () => {
  for (const path of concepts) {
    const index = read(join(dirname(path), "index.md"));
    assert.ok(index.includes(`](${basename(path)})`), path);
  }
});

test("the archive holds the same files", () => {
  const archived = execFileSync("tar", ["-tzf", join(dist, "okf.tar.gz")], {
    encoding: "utf8",
  })
    .split("\n")
    .filter((path) => path && !path.endsWith("/"));
  assert.deepEqual(archived.sort(), files.map((path) => `okf/${path}`).sort());
});
