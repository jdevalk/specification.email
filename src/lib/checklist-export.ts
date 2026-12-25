import { getCollection } from "astro:content";
import { categories, site } from "~/lib/site";

/**
 * Version of the JSON and CSV formats. Adding a field, or a CSV column at the end,
 * keeps the number. Renaming, removing, or redefining one raises it.
 */
export const FORMAT_VERSION = 1;

/** Every published topic, in the order of the checklist page. */
export async function checklistItems() {
  const topics = await getCollection("spec", ({ data }) => !data.draft);
  const slugOf = (topic: (typeof topics)[number]) =>
    topic.data.slug ?? topic.id.split("/").pop()!;
  const idOf = (topic: (typeof topics)[number]) =>
    `${topic.data.category}/${slugOf(topic)}`;
  const ids = new Map(topics.map((topic) => [slugOf(topic), idOf(topic)]));

  return categories.flatMap((category) =>
    topics
      .filter((topic) => topic.data.category === category.slug)
      .sort((a, b) => a.data.order - b.data.order)
      .map((topic) => {
        const id = idOf(topic);
        return {
          id,
          title: topic.data.title,
          category: category.slug,
          status: topic.data.status,
          summary: topic.data.summary,
          url: `${site.url}/spec/${id}/`,
          markdownUrl: `${site.url}/spec/${id}.md`,
          updated: topic.data.updated ?? null,
          sources: topic.data.sources,
          related: topic.data.relatedSlugs.flatMap((slug) => ids.get(slug) ?? []),
        };
      }),
  );
}
