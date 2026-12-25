import type { APIRoute } from "astro";
import { site } from "~/lib/site";

// RFC 9727: an RFC 9264 linkset. Every member of a context object other than
// `anchor` is a relation type holding an array of link targets.
const linkset = [
  {
    anchor: `${site.url}/`,
    describedby: [
      {
        href: `${site.url}/llms.txt`,
        type: "text/plain",
        title: "Site index for LLMs",
      },
    ],
    alternate: [
      {
        href: `${site.url}/rss.xml`,
        type: "application/rss+xml",
        title: "Changelog feed",
      },
    ],
    // Not a registered relation type, so it has to be a URI (RFC 8288, section 2.1.2).
    "https://specification.website/schemas/schemamap/0.1#index": [
      {
        href: `${site.url}/schemamap.xml`,
        type: "application/xml",
        title: "Index of JSON-LD endpoints",
      },
    ],
    "service-meta": [
      {
        href: `${site.url}/.well-known/security.txt`,
        type: "text/plain",
        title: "Security contact (RFC 9116)",
      },
      {
        href: `${site.url}/.well-known/ai-catalog.json`,
        type: "application/json",
        title: "AI catalog",
      },
    ],
    license: [
      {
        href: "https://creativecommons.org/licenses/by/4.0/",
        title: "Content licence (CC BY 4.0)",
      },
      {
        href: `${site.repo}/blob/main/LICENSE`,
        title: "Code licence (MIT)",
      },
    ],
  },
  {
    anchor: `${site.url}/spec/`,
    describedby: [
      {
        href: `${site.url}/schema/spec.json`,
        type: "application/ld+json",
        title: "Every topic as a JSON-LD graph",
      },
      {
        href: `${site.url}/sitemap-index.xml`,
        type: "application/xml",
        title: "All topic URLs",
      },
    ],
    alternate: [
      {
        href: `${site.url}/llms-full.txt`,
        type: "text/plain",
        title: "Every topic in one Markdown file",
      },
    ],
  },
  {
    anchor: `${site.url}/checklist/`,
    alternate: [
      {
        href: `${site.url}/checklist.md`,
        type: "text/markdown",
        title: "The checklist as a Markdown task list",
      },
      {
        href: `${site.url}/export/v1/checklist.json`,
        type: "application/json",
        title: "Checklist data as JSON",
      },
      {
        href: `${site.url}/export/v1/checklist.csv`,
        type: "text/csv",
        title: "Checklist data as CSV",
      },
    ],
  },
  {
    anchor: site.mcp.endpoint,
    "service-desc": [
      {
        href: `${site.url}/.well-known/mcp/server-card.json`,
        type: "application/json",
        title: "MCP server card",
      },
    ],
    "service-doc": [
      {
        href: `${site.url}/mcp/`,
        type: "text/html",
        title: "How to connect to the MCP server",
      },
    ],
  },
  {
    anchor: "https://mcp.specification.email/a2a/v1",
    "service-desc": [
      {
        href: `${site.url}/.well-known/agent-card.json`,
        type: "application/json",
        title: "A2A agent card",
      },
    ],
    "service-doc": [
      {
        href: `${site.url}/mcp/`,
        type: "text/html",
        title: "How to connect to the MCP and A2A server",
      },
    ],
  },
];

// The built site is static, so the response headers live in public/_headers.
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ linkset }, null, 2), {
    headers: { "Content-Type": "application/linkset+json" },
  });
