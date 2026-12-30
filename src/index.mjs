import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
export { DawgyMcpClient, DawgyMcpError } from "../examples/streamable-http-client/client.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

function loadJson(relativePath) {
  return JSON.parse(readFileSync(join(ROOT, relativePath), "utf8"));
}

export const DAWGY_MCP_ENDPOINT = "https://mcp.daw.gy";

export function loadServerManifest() {
  return loadJson("server.json");
}

export function loadCatalogManifest() {
  return loadJson("catalog/manifest.json");
}

export function loadCompactTools() {
  return loadJson("catalog/compact-tools.json");
}

export function loadExpertTools() {
  return loadJson("catalog/tools.json");
}

export function loadPrompts() {
  return loadJson("catalog/prompts.json");
}

export function loadResources() {
  return loadJson("catalog/resources.json");
}

export function loadFxCatalog() {
  return loadJson("catalog/fx-catalog.json");
}

export function loadActionsSummary() {
  return loadJson("catalog/actions-summary.json");
}
