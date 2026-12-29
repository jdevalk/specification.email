/**
 * Content negotiation: the same URL answers with HTML for browsers and with
 * Markdown for clients that ask for it, as on specification.website.
 *
 *   /                          → /llms.txt
 *   /checklist/                → /checklist.md
 *   /spec/<category>/<slug>/   → /spec/<category>/<slug>.md
 *
 * Both representations carry `Vary: Accept`, so caches keep them apart.
 * public/_routes.json limits Functions to the paths that need them.
 */

const TOPIC = /^\/spec\/([^/]+)\/([^/.]+)\/$/;

function markdownPath(pathname: string): string | null {
  if (pathname === "/") return "/llms.txt";
  if (pathname === "/checklist/") return "/checklist.md";
  const topic = pathname.match(TOPIC);
  return topic ? `/spec/${topic[1]}/${topic[2]}.md` : null;
}

/** The q value a client gives a media type it names, or 0 if it does not name it. */
function quality(accept: string, type: string): number {
  for (const range of accept.toLowerCase().split(",")) {
    const [name, ...params] = range.split(";").map((part) => part.trim());
    if (name !== type) continue;
    const q = params.find((param) => param.startsWith("q="));
    const value = q ? Number(q.slice(2)) : 1;
    return Number.isNaN(value) ? 1 : value;
  }
  return 0;
}

/** Only an explicit text/markdown counts: a wildcard is what plain HTTP clients send. */
function prefersMarkdown(accept: string): boolean {
  const markdown = quality(accept, "text/markdown");
  return markdown > 0 && markdown >= quality(accept, "text/html");
}

function withVary(response: Response): Response {
  const result = new Response(response.body, response);
  result.headers.append("Vary", "Accept");
  return result;
}

export const onRequest: PagesFunction = async ({ request, env, next }) => {
  const url = new URL(request.url);
  const path = markdownPath(url.pathname);
  if (!path || !["GET", "HEAD"].includes(request.method)) return next();

  if (prefersMarkdown(request.headers.get("Accept") ?? "")) {
    const asset = await env.ASSETS.fetch(new Request(new URL(path, url), request));
    if (asset.ok || asset.status === 304) {
      const response = withVary(asset);
      response.headers.set("Content-Type", "text/markdown; charset=utf-8");
      response.headers.set("Content-Location", path);
      return response;
    }
    // No Markdown copy: fall through, so an unknown topic is still a normal 404.
  }
  return withVary(await next());
};
