import { describe, expect, it } from "vitest";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { buildMcpServer } from "@/server/mcp";
import { newTokenValue, TOKEN_PREFIX } from "@/server/mcp-tokens";
import { sha256Hex } from "@/lib/hash";

describe("mcp", () => {
  it("exposes exactly the 8 tools with Zod-derived schemas", async () => {
    const [a, b] = InMemoryTransport.createLinkedPair();
    await buildMcpServer({ userId: "u", tokenName: "t" }).connect(b);
    const client = new Client({ name: "test", version: "0" });
    await client.connect(a);
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual([
      "attach_r2_diagram", "create_flashcards_batch", "create_mcqs_batch", "critique_distractors",
      "publish_to_community", "query_weak_topics", "tag_exam_blueprint", "update_card_item",
    ]);
    expect(tools.every((t) => t.inputSchema.type === "object")).toBe(true);
  });
  it("rejects invalid input before touching the db", async () => {
    const [a, b] = InMemoryTransport.createLinkedPair();
    await buildMcpServer({ userId: "u", tokenName: "t" }).connect(b);
    const client = new Client({ name: "test", version: "0" });
    await client.connect(a);
    const r = await client.callTool({ name: "create_mcqs_batch", arguments: { deckId: "nope", questions: [] } }).catch((e) => ({ isError: true, e }));
    expect((r as { isError?: boolean }).isError).toBe(true);
  });
  it("tokens are prefixed, unique and hash to 64 hex", async () => {
    const t = newTokenValue();
    expect(t.startsWith(TOKEN_PREFIX)).toBe(true);
    expect(newTokenValue()).not.toBe(t);
    expect(await sha256Hex(t)).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe("mcp http auth", () => {
  it("401s without a token and points at the protected-resource metadata", async () => {
    const { mcp } = await import("@/server/routes/mcp");
    const res = await mcp.request("https://x.test/", { method: "POST" });
    expect(res.status).toBe(401);
    expect(res.headers.get("www-authenticate")).toContain("/.well-known/oauth-protected-resource/api/mcp");
  });
});

describe("mcp http transport", () => {
  const init = { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2099-01-01", capabilities: {}, clientInfo: { name: "c", version: "0" } } };
  const headers = { "content-type": "application/json", accept: "application/json, text/event-stream" };
  it("accepts a client that sends a protocol version newer than the SDK knows", async () => {
    const { serve } = await import("@/server/routes/mcp");
    const call = (body: unknown, extra: Record<string, string> = {}) =>
      serve(new Request("https://x.test/api/mcp", { method: "POST", headers: { ...headers, ...extra }, body: JSON.stringify(body) }), buildMcpServer({ userId: "u", tokenName: "t" }));
    const r1 = await call(init, { "mcp-protocol-version": "2099-01-01" });
    expect(r1.status).toBe(200);
    const r2 = await call({ jsonrpc: "2.0", id: 2, method: "tools/list" }, { "mcp-protocol-version": "2099-01-01" });
    expect(r2.status).toBe(200);
    expect(JSON.stringify(await r2.json())).toContain("create_flashcards_batch");
  });
  it("answers GET with 405 instead of an SSE stream", async () => {
    const { serve } = await import("@/server/routes/mcp");
    const r = await serve(new Request("https://x.test/api/mcp", { method: "GET", headers: { accept: "text/event-stream" } }), buildMcpServer({ userId: "u", tokenName: "t" }));
    expect(r.status).toBe(405);
  });
});
