import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { checklistItems, FORMAT_VERSION } from "~/lib/checklist-export";
import { site } from "~/lib/site";

export const GET: APIRoute = async () => {
  const changes = await getCollection("changelog", ({ data }) => !data.draft);
  const body = {
    formatVersion: FORMAT_VERSION,
    name: site.name,
    url: `${site.url}/checklist/`,
    // The newest changelog date, not the build time, so an unchanged spec gives an
    // unchanged file.
    lastChanged:
      changes
        .map((entry) => entry.data.date)
        .sort()
        .at(-1) ?? null,
    license: "https://creativecommons.org/licenses/by/4.0/",
    items: await checklistItems(),
  };
  return new Response(`${JSON.stringify(body, null, 2)}\n`);
};
