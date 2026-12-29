// Runs after `astro build`: writes dist/llms-full.txt and the Open Knowledge Format
// (OKF) bundle, as the dist/okf/ tree and dist/okf.tar.gz. Everything is derived from
// src/content/. scripts/test-okf.mjs checks the result.
// OKF 0.2: https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md
import { mkdir, readFile, readdir, writeFile, rm } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { execFileSync } from "node:child_process";
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";

const root = new URL("..", import.meta.url).pathname;
const contentRoot = join(root, "src/content/spec");
const changelogRoot = join(root, "src/content/changelog");
const site = "https://specification.email";
const okfVersion = "0.2";
const dist = join(root, "dist");
const okfRoot = join(dist, "okf");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.isFile() && entry.name.endsWith(".md")) yield path;
  }
}
function parse(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error("Missing frontmatter");
  return { data: parseYaml(match[1]), body: match[2].trim() };
}

await rm(okfRoot, { recursive: true, force: true });
const entries = [];
for await (const file of walk(contentRoot)) {
  const { data, body } = parse(await readFile(file, "utf8"));
  if (data.draft) continue;
  const rel = relative(contentRoot, file).replace(/\\/g, "/");
  const category = data.category ?? rel.split("/")[0];
  const slug = data.slug ?? rel.split("/").pop().replace(/\.md$/, "");
  const canonical = `${site}/spec/${category}/${slug}/`;
  const citations = data.sources.map((source) => `- [${source.title}](${source.url})`);
  const article = [body, "", "## Sources", "", ...citations].join("\n");
  entries.push({ data, body, article, category, slug, canonical });
}

const slugs = new Set(entries.map(({ slug }) => slug));
if (slugs.size !== entries.length) throw new Error("Topic slugs must be unique");
for (const { data, category, slug } of entries) {
  for (const related of data.relatedSlugs ?? []) {
    if (related === slug || !slugs.has(related)) {
      throw new Error(`Invalid related topic in ${category}/${slug}: ${related}`);
    }
  }
}
entries.sort((a, b) => a.category.localeCompare(b.category) || a.data.order - b.data.order);
const full = [
  "# The Email Specification",
  "",
  "> A platform-agnostic specification of what reliable, accessible, secure email does.",
  "",
  ...entries.flatMap((entry) => [
    `## ${entry.data.title}`,
    "",
    `Canonical: ${entry.canonical}`,
    `Status: ${entry.data.status}`,
    "",
    entry.article,
    "",
  ]),
].join("\n");
await writeFile(join(dist, "llms-full.txt"), full);

// ---- OKF bundle ----
const categories = JSON.parse(
  await readFile(join(root, "src/data/categories.json"), "utf8"),
).sort((a, b) => a.order - b.order);

async function writeOkf(path, content) {
  const target = join(okfRoot, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${content.trim()}\n`);
}
const frontmatter = (data) => `---\n${stringifyYaml(data, { lineWidth: 0 })}---\n`;

// In a bundle a leading slash means the bundle root, so a link to a topic becomes a link
// to its concept file. Other site pages are not in the bundle and get an absolute URL.
const topicPaths = new Set(
  entries.map(({ category, slug }) => `/spec/${category}/${slug}`),
);
const bundleLinks = (markdown) =>
  markdown.replace(/\]\((\/[^)#\s]*)(#[^)\s]*)?/g, (_match, path, hash = "") => {
    const topic = path.replace(/\/$/, "");
    return topicPaths.has(topic) ? `](${topic}.md${hash}` : `](${site}${path}${hash}`;
  });

// One reference concept per cited URL. Sorted, so a slug collision resolves the same way
// on every build.
const cited = new Map();
for (const { data } of entries)
  for (const source of data.sources)
    if (!cited.has(source.url)) cited.set(source.url, source);
const references = new Map();
for (const url of [...cited.keys()].sort()) {
  const source = cited.get(url);
  const base = source.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-+|-+$/g, "");
  const used = new Set([...references.values()].map(({ id }) => id));
  let id = base;
  for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
  references.set(url, { ...source, id });
}

for (const { data, body, category, slug, canonical } of entries) {
  await writeOkf(
    `spec/${category}/${slug}.md`,
    [
      frontmatter({
        type: "Check",
        title: data.title,
        description: data.summary,
        resource: canonical,
        tags: [category, data.status],
        sources: data.sources.map((source) => {
          const { id } = references.get(source.url);
          return {
            id,
            title: source.title,
            resource: source.url,
            // Not `author`: OKF defines that as an actor, and we only know the publisher.
            ...(source.publisher ? { publisher: source.publisher } : {}),
            mirror: `/references/${id}.md`,
          };
        }),
        category,
        // Not `status`: OKF reserves that key for draft, stable or deprecated.
        requirement: data.status,
        ...(data.updated ? { source_updated_at: data.updated } : {}),
      }),
      `# ${data.title}\n`,
      `> ${data.summary}\n`,
      bundleLinks(body),
    ].join("\n"),
  );
}

for (const { id, title, url, publisher } of references.values()) {
  await writeOkf(
    `references/${id}.md`,
    [
      frontmatter({
        type: "Reference",
        title,
        resource: url,
        ...(publisher ? { publisher } : {}),
      }),
      `# ${title}\n`,
      `Cited by The Email Specification. Read it at <${url}>.`,
    ].join("\n"),
  );
}
await writeOkf(
  "references/index.md",
  [
    "# References\n",
    ...[...references.values()]
      .sort((a, b) => a.id.localeCompare(b.id))
      .map(
        ({ id, title, publisher }) =>
          `* [${title}](${id}.md)${publisher ? ` - ${publisher}` : ""}`,
      ),
  ].join("\n"),
);

const usedCategories = categories.filter(({ slug }) =>
  entries.some(({ category }) => category === slug),
);
for (const category of usedCategories) {
  await writeOkf(
    `spec/${category.slug}/index.md`,
    [
      `# ${category.title}\n`,
      ...entries
        .filter((entry) => entry.category === category.slug)
        .map(({ data, slug }) => `* [${data.title}](${slug}.md) - ${data.summary}`),
    ].join("\n"),
  );
}

const changes = [];
for await (const file of walk(changelogRoot)) {
  const { data, body } = parse(await readFile(file, "utf8"));
  if (!data.draft) changes.push({ ...data, body });
}
changes.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
const lead = { added: "Creation", removed: "Deprecation" };
await writeOkf(
  "log.md",
  [
    "# Changelog",
    ...[...new Set(changes.map(({ date }) => date))].flatMap((date) => [
      `\n## ${date}\n`,
      ...changes
        .filter((change) => change.date === date)
        .map(
          ({ title, type, body }) =>
            `* **${lead[type] ?? "Update"}**: ${title}. ${bundleLinks(body).replace(/\s+/g, " ")}`,
        ),
    ]),
  ].join("\n"),
);

// The only index that may carry front matter, and only for okf_version.
await writeOkf(
  "index.md",
  [
    frontmatter({ okf_version: okfVersion }),
    "# The Email Specification\n",
    `${entries.length} topics, generated from ${site}. Content licence: CC BY 4.0.\n`,
    "# Categories\n",
    ...usedCategories.map(
      ({ slug, title, summary }) => `* [${title}](spec/${slug}/index.md) - ${summary}`,
    ),
    "\n# About this bundle\n",
    "* [References](references/index.md) - Every source the topics cite.",
    "* [Changelog](log.md) - Changes to the specification, newest first.",
  ].join("\n"),
);
execFileSync("tar", ["-czf", join(dist, "okf.tar.gz"), "-C", dist, "okf"]);
console.log(`✓ generated llms-full.txt and OKF bundle from ${entries.length} topics`);
