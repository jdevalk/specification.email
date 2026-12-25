import type { APIRoute } from "astro";
import { checklistItems } from "~/lib/checklist-export";

// RFC 4180: CRLF line ends, and quotes doubled inside quoted fields.
const field = (value: string | null) => `"${(value ?? "").replaceAll('"', '""')}"`;

export const GET: APIRoute = async () => {
  // Add new columns at the end only. See FORMAT_VERSION.
  const rows = (await checklistItems()).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    status: item.status,
    summary: item.summary,
    url: item.url,
    markdown_url: item.markdownUrl,
    updated: item.updated,
    source_urls: item.sources.map((source) => source.url).join(" "),
    related: item.related.join(" "),
  }));
  const lines = [
    Object.keys(rows[0]!).join(","),
    ...rows.map((row) => Object.values(row).map(field).join(",")),
  ];
  return new Response(`${lines.join("\r\n")}\r\n`);
};
