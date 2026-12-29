// Protocol tests for the Worker. Run with `npm run mcp:test` from the repo root.
// They call the real fetch handler with the generated manifest: no Wrangler, no
// network. They check the wire contract, not how search ranks its results.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import worker from "../src/index.ts";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const manifest = readJson("../src/data.json");
const origin = "https://mcp.example";

async function post(body, path = "/mcp") {
  const response = await worker.fetch(
    new Request(`${origin}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
  const text = await response.text();
  return { response, text, json: text ? JSON.parse(text) : null };
}
const rpc = (method, params, id = 1) => ({ jsonrpc: "2.0", id, method, params });
async function call(method, params, path) {
  const { response, json } = await post(rpc(method, params, "request-7"), path);
  assert.equal(response.status, 200);
  assert.equal(json.jsonrpc, "2.0");
  assert.equal(json.id, "request-7");
  return json;
}
const callTool = async (name, args = {}) =>
  (await call("tools/call", { name, arguments: args })).result;

test("the generated manifest has content to serve", () => {
  assert.ok(manifest.topics.length > 0);
  assert.ok(manifest.categories.length > 0);
  assert.ok(manifest.changelog.length > 0);
  assert.ok(manifest.considered.length > 0);
});

test("initialize returns the protocol version, capabilities and server info", async () => {
  const { response, json } = await post(
    rpc("initialize", {
      protocolVersion: "2025-11-25",
      capabilities: {},
      clientInfo: { name: "test", version: "0" },
    }),
  );
  assert.equal(json.result.protocolVersion, "2025-11-25");
  assert.equal(response.headers.get("MCP-Protocol-Version"), "2025-11-25");
  assert.ok(json.result.capabilities.tools);
  assert.ok(json.result.capabilities.prompts);
  assert.equal(json.result.serverInfo.name, "specification-email");
  assert.equal(typeof json.result.serverInfo.version, "string");
});

test("ping returns an empty result", async () => {
  assert.deepEqual((await call("ping")).result, {});
});

test("notifications get 202 with no body", async () => {
  for (const method of ["notifications/initialized", "notifications/cancelled"]) {
    const { response, text } = await post({ jsonrpc: "2.0", method });
    assert.equal(response.status, 202);
    assert.equal(text, "");
  }
});

test("a batch answers requests and skips notifications", async () => {
  const { json } = await post([
    rpc("ping", undefined, 1),
    { jsonrpc: "2.0", method: "notifications/initialized" },
    rpc("tools/list", undefined, 2),
  ]);
  assert.deepEqual(
    json.map((item) => item.id),
    [1, 2],
  );
});

test("malformed input returns JSON-RPC errors", async () => {
  const cases = [
    ["{", 400, -32700],
    [{ id: 1, method: "ping" }, 400, -32600],
    [{ jsonrpc: "2.0", id: 1 }, 400, -32600],
    [rpc("no/such/method"), 200, -32601],
    [rpc("prompts/get", { name: "no-such-prompt" }), 200, -32602],
  ];
  for (const [body, status, code] of cases) {
    const { response, json } = await post(body);
    assert.equal(response.status, status);
    assert.equal(json.error.code, code);
    assert.equal(json.result, undefined);
  }
});

const examples = {
  search: { query: "dmarc" },
  list_topics: {},
  get_topic: { slug: manifest.topics[0].slug },
  get_checklist: {},
  get_categories: {},
  get_changes: {},
};

test("tools/list describes the six read-only tools", async () => {
  const { tools } = (await call("tools/list")).result;
  assert.deepEqual(tools.map((tool) => tool.name).sort(), Object.keys(examples).sort());
  for (const tool of tools) {
    assert.ok(tool.description, `${tool.name} has a description`);
    assert.equal(tool.inputSchema.type, "object");
    assert.equal(tool.annotations.readOnlyHint, true);
    for (const required of tool.inputSchema.required ?? [])
      assert.ok(tool.inputSchema.properties[required], `${tool.name}.${required}`);
  }
});

for (const [name, args] of Object.entries(examples)) {
  test(`${name} returns text and structured content`, async () => {
    const result = await callTool(name, args);
    assert.notEqual(result.isError, true);
    assert.equal(result.content[0].type, "text");
    assert.ok(result.content[0].text.length > 0);
    assert.equal(typeof result.structuredContent, "object");
  });
}

test("failed tool calls are tool results with isError", async () => {
  for (const [name, args] of [
    ["search", {}],
    ["get_topic", { slug: "no-such-topic" }],
    ["no_such_tool", {}],
  ]) {
    const result = await callTool(name, args);
    assert.equal(result.isError, true, name);
    assert.equal(result.content[0].type, "text");
  }
});

test("empty results still carry structured content", async () => {
  const search = await callTool("search", { query: "zqxjkvwmpb" });
  assert.equal(search.structuredContent.count, 0);
  assert.equal(search.structuredContent.consideredCount, 0);
  assert.ok(search.content[0].text.length > 0);
  const changes = await callTool("get_changes", { since: "9999-01-01" });
  assert.deepEqual(changes.structuredContent, { count: 0, changes: [] });
});

test("every topic in the manifest can be fetched by slug", async () => {
  const { structuredContent } = await callTool("list_topics");
  assert.equal(structuredContent.count, manifest.topics.length);
  for (const topic of manifest.topics) {
    const result = await callTool("get_topic", { slug: topic.slug });
    assert.equal(result.structuredContent.url, topic.url);
    assert.ok(result.content[0].text.includes(topic.body));
  }
});

test("status and category filters narrow the checklist", async () => {
  const { status, category } = manifest.topics[0];
  const { structuredContent } = await callTool("get_checklist", { status, category });
  const expected = manifest.topics.filter(
    (topic) => topic.status === status && topic.category === category,
  );
  assert.equal(structuredContent.count, expected.length);
  assert.deepEqual(
    structuredContent.categories.map((group) => group.category.slug),
    [category],
  );
});

test("considered entries are reported apart from requirements", async () => {
  const [entry] = manifest.considered;
  const { structuredContent, content } = await callTool("search", { query: entry.title });
  assert.ok(structuredContent.considered.some((item) => item.title === entry.title));
  assert.ok(!structuredContent.results.some((item) => item.title === entry.title));
  assert.ok(content[0].text.includes("## Considered and not included"));
});

test("prompts/list and prompts/get return the audit prompt", async () => {
  const { prompts } = (await call("prompts/list")).result;
  assert.deepEqual(
    prompts.map((prompt) => prompt.name),
    ["audit_email"],
  );
  const { messages } = (await call("prompts/get", { name: "audit_email" })).result;
  assert.equal(messages[0].role, "user");
  assert.ok(messages[0].content.text.includes("- [ ] "));
});

test("A2A message/send answers with a message and rejects other methods", async () => {
  const { result } = await call(
    "message/send",
    { message: { contextId: "context-1", parts: [{ kind: "text", text: "dmarc" }] } },
    "/a2a/v1",
  );
  assert.equal(result.kind, "message");
  assert.equal(result.role, "agent");
  assert.equal(result.contextId, "context-1");
  assert.ok(result.parts[0].text.length > 0);
  assert.equal((await call("tasks/get", {}, "/a2a/v1")).error.code, -32601);
});

test("HTTP surface: preflight, landing page, server card and unknown paths", async () => {
  const fetch = (path, method = "GET") =>
    worker.fetch(new Request(`${origin}${path}`, { method }));
  const preflight = await fetch("/mcp", "OPTIONS");
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), "*");
  assert.equal((await fetch("/")).status, 200);
  assert.equal((await fetch("/no-such-path")).status, 404);

  const card = await (await fetch("/.well-known/mcp/server-card.json")).json();
  assert.equal(card.transport.url, `${origin}/mcp`);
});
