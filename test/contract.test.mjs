import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  DAWGY_MCP_ENDPOINT,
  DawgyMcpClient,
  DawgyMcpError,
  loadActionsSummary,
  loadCatalogManifest,
  loadCompactTools,
  loadExpertTools,
  loadFxCatalog,
  loadPrompts,
  loadResources,
  loadServerManifest,
} from "../src/index.mjs";
import { parseSseJsonRpc } from "../examples/streamable-http-client/client.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

test("server.json matches Official MCP Registry schema requirements", () => {
  const server = loadServerManifest();
  assert.equal(server.name, "io.github.dawgy-studio/dawgy");
  assert.equal(server.repository?.url, "https://github.com/dawgy-studio/dawgy-mcp");
  assert.equal(server.websiteUrl, "https://daw.gy/mcp");
  assert.ok(Array.isArray(server.remotes) && server.remotes.length === 1);
  assert.equal(server.remotes[0].type, "streamable-http");
  assert.equal(server.remotes[0].url, DAWGY_MCP_ENDPOINT);
  assert.ok(Array.isArray(server.icons) && server.icons.length >= 2);
});

test("catalog manifest and tool schemas are internally consistent", () => {
  const manifest = loadCatalogManifest();
  const compact = loadCompactTools();
  const expert = loadExpertTools();
  const prompts = loadPrompts();
  const resources = loadResources();
  const fx = loadFxCatalog();
  const actions = loadActionsSummary();

  assert.equal(compact.length, manifest.compactToolCount);
  assert.equal(compact.length, 18);
  assert.equal(expert.length, manifest.toolCount);
  assert.ok(expert.length >= 190);
  assert.equal(prompts.length, manifest.promptCount);
  assert.equal(resources.length, manifest.resourceCount);
  assert.ok(fx && typeof fx === "object");
  assert.ok(actions && typeof actions === "object");

  const expectedCore = [
    "capabilities",
    "project",
    "inspect",
    "validate",
    "apply",
    "compose",
    "arrange",
    "mix",
    "listen",
    "history",
    "render",
    "export",
  ];
  const compactNames = new Set(compact.map((t) => t.name));
  for (const name of expectedCore) {
    assert.ok(compactNames.has(name), `compact profile must expose ${name}`);
  }
  for (const tool of compact) {
    assert.equal(typeof tool.name, "string");
    assert.ok(tool.description.length > 20, `${tool.name} needs a clear description`);
    assert.equal(tool.inputSchema?.type, "object", `${tool.name} inputSchema must be object`);
  }
});

test("public action registry documents the performance and drum contracts", () => {
  const entries = JSON.parse(readFileSync(join(ROOT, "catalog/action-registry.json"), "utf8"));
  const byKey = new Map(entries.map(entry => [entry.key, entry]));
  assert.ok(byKey.get("compose.guitar_stroke")?.parameters.frets);
  assert.ok(byKey.get("compose.strum")?.parameters.spreadSteps);
  assert.ok(byKey.get("compose.drums")?.parameters.hitIndices);
  assert.ok(byKey.has("sound_design.interpret_phrase"));
  assert.ok(byKey.has("sound_design.compare_interpretations"));
});

test("dawgy-producer Agent Skill has valid frontmatter and production guidance", () => {
  const skill = readFileSync(join(ROOT, "skills/dawgy-producer/SKILL.md"), "utf8");
  assert.ok(skill.startsWith("---\n"), "SKILL.md must begin with YAML frontmatter");
  assert.match(skill, /name:\s*dawgy-producer/);
  assert.match(skill, /audition/i);
  assert.match(skill, /validate/i);
});

test("client configuration files are valid JSON and target https://mcp.daw.gy", () => {
  const jsonConfigs = [
    "clients/claude-desktop.json",
    "clients/cursor.json",
    "clients/vscode.json",
    "clients/opencode.json",
  ];
  for (const rel of jsonConfigs) {
    const raw = readFileSync(join(ROOT, rel), "utf8");
    const parsed = JSON.parse(raw);
    assert.ok(JSON.stringify(parsed).includes("https://mcp.daw.gy"), `${rel} must reference mcp.daw.gy`);
  }
  const toml = readFileSync(join(ROOT, "clients/codex.toml"), "utf8");
  assert.match(toml, /url\s*=\s*"https:\/\/mcp\.daw\.gy"/);
});

test("verified session artifacts exist and parse cleanly", () => {
  const orig = JSON.parse(
    readFileSync(join(ROOT, "examples/verified-session/color-steps-original.dawgy.json"), "utf8")
  );
  const edit = JSON.parse(
    readFileSync(join(ROOT, "examples/verified-session/color-steps-edit.dawgy.json"), "utf8")
  );
  assert.ok(orig && typeof orig === "object");
  assert.ok(edit && typeof edit === "object");
  assert.notEqual(JSON.stringify(orig), JSON.stringify(edit), "edited session must differ from original");
});

test("DawgyMcpClient handles Streamable HTTP JSON, SSE, session IDs, and errors", async () => {
  const seen = [];
  const mockFetch = async (url, init) => {
    seen.push({ url, method: init.method, headers: init.headers, body: init.body });
    if (init.method === "DELETE") {
      return new Response(null, { status: 204 });
    }
    const req = JSON.parse(init.body);
    if (req.method === "initialize") {
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: req.id,
          result: { serverInfo: { name: "dawgy-mcp", version: "2.1.0" } },
        }),
        {
          status: 200,
          headers: {
            "content-type": "application/json",
            "mcp-session-id": "sess_test_123",
          },
        }
      );
    }
    if (req.method === "notifications/initialized") {
      return new Response(null, { status: 202 });
    }
    if (req.method === "tools/list") {
      const sse = [
        "event: message",
        `data: ${JSON.stringify({ jsonrpc: "2.0", id: req.id, result: { tools: [{ name: "capabilities" }] } })}`,
        "",
        "",
      ].join("\n");
      return new Response(sse, {
        status: 200,
        headers: { "content-type": "text/event-stream" },
      });
    }
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id: req.id,
        error: { code: -32601, message: "Method not found" },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  const client = new DawgyMcpClient({
    endpoint: "https://mcp.daw.gy",
    apiKey: "dwg_test_key",
    fetchImpl: mockFetch,
  });

  const init = await client.initialize();
  assert.equal(init.serverInfo.name, "dawgy-mcp");
  assert.equal(client.sessionId, "sess_test_123");

  const list = await client.listTools();
  assert.equal(list.tools[0].name, "capabilities");
  assert.equal(seen[2].headers["mcp-session-id"], "sess_test_123");
  assert.equal(seen[2].headers.authorization, "Bearer dwg_test_key");

  await assert.rejects(
    () => client.callTool("nonexistent", {}),
    (err) => err instanceof DawgyMcpError && err.code === -32601
  );

  await client.close();
  assert.equal(client.sessionId, null);
  assert.equal(seen.at(-1).method, "DELETE");

  // Direct SSE parser edge case
  const parsed = parseSseJsonRpc(
    "event: ping\ndata: keepalive\n\nevent: message\ndata: {\"jsonrpc\":\"2.0\",\"id\":7,\"result\":{\"ok\":true}}\n\n",
    7
  );
  assert.deepEqual(parsed.result, { ok: true });
});
