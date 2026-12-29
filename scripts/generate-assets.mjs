import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { renderOgCard } from "./og-card.mjs";
import { glob } from "node:fs/promises";
import { parse } from "yaml";
import pngToIco from "png-to-ico";

const favicon = await readFile(new URL("../public/favicon.svg", import.meta.url));
const renderIcon = (size) => sharp(favicon).resize(size, size).png().toBuffer();
const [icon16, icon32, icon192, icon512] = await Promise.all([
  renderIcon(16),
  renderIcon(32),
  renderIcon(192),
  renderIcon(512),
]);

await Promise.all([
  writeFile(
    new URL("../public/favicon.ico", import.meta.url),
    await pngToIco([icon16, icon32]),
  ),
  writeFile(new URL("../public/apple-touch-icon.png", import.meta.url), icon192),
  writeFile(new URL("../public/icon-192.png", import.meta.url), icon192),
  writeFile(new URL("../public/icon-512.png", import.meta.url), icon512),
]);

// ---- Homepage social card, matching the purple field-guide identity ----
const topics = [];
for await (const path of glob("src/content/spec/**/*.{md,mdx}", {
  cwd: fileURLToPath(new URL("..", import.meta.url)),
})) {
  const content = await readFile(new URL(`../${path}`, import.meta.url), "utf8");
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) continue;
  const data = parse(frontmatter[1]);
  if (data.draft) continue;
  const file = path.split(/[\\/]/).pop();
  topics.push({ ...data, slug: data.slug ?? file.replace(/\.mdx?$/, "") });
}
const areaCount = new Set(topics.map(({ category }) => category)).size;
const saveJpeg = async (card, path) => {
  const target = fileURLToPath(new URL(`../public/${path}`, import.meta.url));
  await mkdir(dirname(target), { recursive: true });
  await sharp(card).jpeg({ quality: 92, chromaSubsampling: "4:4:4" }).toFile(target);
};
const card = await renderOgCard({
  site: "email",
  home: true,
  summary:
    "A field guide to email that arrives, works for everyone, and earns its place in the inbox.",
  footnote: `${topics.length} topics · ${areaCount} areas`,
});
await saveJpeg(card, "og-default.jpg");

// ---- One card per category and topic. Built every time, never committed. ----
await rm(new URL("../public/og/", import.meta.url), { recursive: true, force: true });
const categories = JSON.parse(
  await readFile(new URL("../src/data/categories.json", import.meta.url), "utf8"),
);
for (const category of categories) {
  const items = topics.filter((topic) => topic.category === category.slug);
  await saveJpeg(
    await renderOgCard({
      site: "email",
      title: category.title,
      summary: category.summary,
      footnote: `${items.length} topics`,
    }),
    `og/spec/${category.slug}.jpg`,
  );
  for (const topic of items) {
    await saveJpeg(
      await renderOgCard({
        site: "email",
        title: topic.title,
        summary: topic.summary,
        label: category.title,
        footnote: topic.status[0].toUpperCase() + topic.status.slice(1),
      }),
      `og/spec/${category.slug}/${topic.slug}.jpg`,
    );
  }
}
console.log(
  `✓ generated favicon, app icons, and 1200×675 social cards: home, ${categories.length} categories, ${topics.length} topics`,
);
