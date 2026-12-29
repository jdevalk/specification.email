import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { categories, site } from "~/lib/site";

// Escape characters that would break Markdown link text or render as raw HTML
// (some titles are literal tag names like `<meta name="description">`).
// Same helpers as checklist.md.ts.
function esc(s: string): string {
  return s.replace(/[\\[\]<>]/g, (c) => `\\${c}`);
}

// Body/prose text only needs angle brackets escaped so tag-like fragments
// render literally instead of being swallowed as HTML.
function escProse(s: string): string {
  return s.replace(/[<>]/g, (c) => `\\${c}`);
}

// Links point at the Markdown copies, as the llms.txt proposal asks, not at HTML.
export const GET: APIRoute = async () => {
  const topics = await getCollection("spec", ({ data }) => !data.draft);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "A platform-agnostic specification of what a good email does. Each topic has a status: `required`, `recommended`, `optional`, or `avoid`. The links below go to the Markdown copy of each topic, with its sources. The HTML page is at the same address with a trailing slash in place of `.md`.",
    "",
    `- [Everything in one file](${site.url}/llms-full.txt)`,
    `- [The specification as a Markdown task list](${site.url}/checklist.md)`,
    `- [MCP server](${site.mcp.endpoint}), read-only and without authentication. It can search, fetch topics, build a checklist, and list changes since a date.`,
    "",
  ];
  for (const category of categories) {
    const items = topics
      .filter((topic) => topic.data.category === category.slug)
      .sort(
        (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
      );
    if (!items.length) continue;
    lines.push(`## ${category.title}`, "", category.summary, "");
    for (const topic of items) {
      const slug = topic.data.slug ?? topic.id.split("/").pop();
      lines.push(
        `- [${esc(topic.data.title)}](${site.url}/spec/${category.slug}/${slug}.md): (${topic.data.status}) ${escProse(topic.data.summary)}`,
      );
    }
    lines.push("");
  }
  lines.push(
    "## Project",
    "",
    `- [About](${site.url}/about/): What the specification is and how it is built.`,
    `- [Changelog](${site.url}/changelog/): What changed and when. Also available as an [RSS feed](${site.url}/rss.xml).`,
    `- [Considered, not included](${site.url}/considered/): Technologies left out on purpose, and why.`,
    `- [MCP server](${site.url}/mcp/): How to connect a client.`,
    `- [Contribute](${site.url}/contribute/): How to propose a change.`,
    `- [Source on GitHub](${site.repo}): Code under MIT, content under CC BY 4.0.`,
    "",
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
