export const DAWGY_MCP_ENDPOINT: "https://mcp.daw.gy";

export interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, unknown>;
}

export interface DawgyCatalogManifest {
  schemaVersion: number;
  serverInfo: {
    name: string;
    title: string;
    version: string;
    description: string;
    websiteUrl: string;
  };
  protocolVersion: string;
  defaultProfile: string;
  compactToolCount: number;
  toolCount: number;
  actionRegistryCount: number;
  promptCount: number;
  resourceCount: number;
  toolNames: string[];
}

export interface DawgyMcpClientOptions {
  endpoint?: string;
  apiKey?: string;
  protocolVersion?: string;
  clientName?: string;
  clientVersion?: string;
  fetchImpl?: typeof fetch;
}

export class DawgyMcpError extends Error {
  readonly code?: number;
  readonly status?: number;
  readonly data?: unknown;
  constructor(message: string, details?: { code?: number; status?: number; data?: unknown });
}

export class DawgyMcpClient {
  sessionId: string | null;
  constructor(options?: DawgyMcpClientOptions);
  initialize(): Promise<Record<string, unknown>>;
  listTools(): Promise<{ tools: McpToolDefinition[] }>;
  listResources(): Promise<{ resources: Array<Record<string, unknown>> }>;
  callTool<T = Record<string, unknown>>(name: string, args?: Record<string, unknown>): Promise<T>;
  close(): Promise<void>;
}

export function loadServerManifest(): Record<string, unknown>;
export function loadCatalogManifest(): DawgyCatalogManifest;
export function loadCompactTools(): McpToolDefinition[];
export function loadExpertTools(): McpToolDefinition[];
export function loadPrompts(): Array<Record<string, unknown>>;
export function loadResources(): Array<Record<string, unknown>>;
export function loadFxCatalog(): Record<string, unknown>;
export function loadActionsSummary(): Record<string, unknown>;
