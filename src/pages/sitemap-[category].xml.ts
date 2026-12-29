import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { categories, site } from "~/lib/site";

export function getStaticPaths() {
  return categories.map((category) => ({ params: { category: category.slug } }));
}
export const GET: APIRoute = async ({ params }) => {
  const topics = await getCollection(
    "spec",
    ({ data }) => !data.draft && data.category === params.category,
  );
  // lastmod comes only from a topic's own `updated` date, never from build time.
  // The category page tracks the newest topic it lists.
  const newest = topics
    .flatMap((topic) => topic.data.updated ?? [])
    .sort()
    .at(-1);
  const pages = [
    { path: `/spec/${params.category}/`, lastmod: newest },
    ...topics.map((topic) => ({
      path: `/spec/${params.category}/${topic.data.slug ?? topic.id.split("/").pop()}/`,
      lastmod: topic.data.updated,
    })),
  ];
  const urls = pages
    .map(
      ({ path, lastmod }) =>
        `<url><loc>${new URL(path, site.url).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`,
    )
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
