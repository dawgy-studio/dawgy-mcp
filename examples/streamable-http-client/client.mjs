/**
 * Minimal, zero-dependency Streamable HTTP MCP client for DAWgy Studio.
 *
 * Implements MCP Streamable HTTP (`2025-03-26` / `2024-11-05`):
 *  - JSON-RPC 2.0 over POST with `Accept: application/json, text/event-stream`
 *  - Automatic `Mcp-Session-Id` header persistence across turns
 *  - Handles both direct JSON and Server-Sent Event (`text/event-stream`) replies
 *  - Bearer API-key authentication (`Authorization: Bearer dwg_...`)
 */

export class DawgyMcpError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = "DawgyMcpError";
    if (details.code !== undefined) this.code = details.code;
    if (details.status !== undefined) this.status = details.status;
    if (details.data !== undefined) this.data = details.data;
  }
}

/**
 * Parse the last JSON-RPC message matching `expectedId` from a `text/event-stream` payload.
 * @param {string} body
 * @param {number | string | null} expectedId
 */
export function parseSseJsonRpc(body, expectedId) {
  const events = body.split(/\r?\n\r?\n/);
  let lastParsed = null;
  for (const block of events) {
    const dataLines = [];
    for (const line of block.split(/\r?\n/)) {
      if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (dataLines.length === 0) continue;
    const raw = dataLines.join("\n").trim();
    if (!raw || raw === "[DONE]") continue;
    try {
      const msg = JSON.parse(raw);
      lastParsed = msg;
      if (expectedId !== null && msg && msg.id === expectedId) {
        return msg;
      }
    } catch {
      // Ignore non-JSON SSE comments or keepalive payloads.
    }
  }
  return lastParsed;
}

export class DawgyMcpClient {
  /**
   * @param {{
   *   endpoint?: string;
   *   apiKey?: string;
   *   protocolVersion?: string;
   *   clientName?: string;
   *   clientVersion?: string;
   *   fetchImpl?: typeof fetch;
   * }} [options]
   */
  constructor(options = {}) {
    this.endpoint = options.endpoint ?? "https://mcp.daw.gy";
    this.apiKey = options.apiKey ?? process.env.DAWGY_API_KEY ?? "";
    this.protocolVersion = options.protocolVersion ?? "2025-03-26";
    this.clientName = options.clientName ?? "dawgy-mcp-client";
    this.clientVersion = options.clientVersion ?? "2.1.0";
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch;
    this.sessionId = null;
    this._nextId = 1;
  }

  _headers() {
    const headers = {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "mcp-protocol-version": this.protocolVersion,
    };
    if (this.apiKey) {
      headers.authorization = this.apiKey.startsWith("Bearer ")
        ? this.apiKey
        : `Bearer ${this.apiKey}`;
    }
    if (this.sessionId) {
      headers["mcp-session-id"] = this.sessionId;
    }
    return headers;
  }

  async _send(method, params, { notification = false } = {}) {
    const id = notification ? null : this._nextId++;
    const payload = notification
      ? { jsonrpc: "2.0", method, ...(params !== undefined ? { params } : {}) }
      : { jsonrpc: "2.0", id, method, ...(params !== undefined ? { params } : {}) };

    const res = await this.fetchImpl(this.endpoint, {
      method: "POST",
      headers: this._headers(),
      body: JSON.stringify(payload),
    });

    const sid = res.headers.get("mcp-session-id");
    if (sid) this.sessionId = sid;

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new DawgyMcpError(
        `MCP HTTP ${res.status} on ${method}: ${text.slice(0, 300)}`,
        { status: res.status, data: text }
      );
    }

    if (notification || res.status === 202 || res.status === 204) {
      return null;
    }

    const contentType = (res.headers.get("content-type") ?? "").toLowerCase();
    const raw = await res.text();
    if (!raw.trim()) return null;

    const msg = contentType.includes("text/event-stream")
      ? parseSseJsonRpc(raw, id)
      : JSON.parse(raw);

    if (!msg) {
      throw new DawgyMcpError(`Empty MCP response for ${method}`, { status: res.status });
    }
    if (msg.error) {
      throw new DawgyMcpError(
        msg.error.message ?? `MCP JSON-RPC error on ${method}`,
        { code: msg.error.code, data: msg.error.data, status: res.status }
      );
    }
    return msg.result;
  }

  async initialize() {
    const result = await this._send("initialize", {
      protocolVersion: this.protocolVersion,
      capabilities: {},
      clientInfo: { name: this.clientName, version: this.clientVersion },
    });
    await this._send("notifications/initialized", undefined, { notification: true });
    return result;
  }

  async listTools() {
    return this._send("tools/list", {});
  }

  async listResources() {
    return this._send("resources/list", {});
  }

  async callTool(name, args = {}) {
    return this._send("tools/call", { name, arguments: args });
  }

  async close() {
    if (!this.sessionId) return;
    await this.fetchImpl(this.endpoint, {
      method: "DELETE",
      headers: this._headers(),
    }).catch(() => {});
    this.sessionId = null;
  }
}
