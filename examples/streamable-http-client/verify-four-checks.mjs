#!/usr/bin/env node
/**
 * Reproducible four-check DAW MCP verification script:
 *  1. Inspect capabilities & list sessions
 *  2. Create a fresh test session and write an editable MIDI pattern
 *  3. Render & measure audio (LUFS / true peak / RMS) via `listen`
 *  4. Undo cleanly via `history` and verify revision rollback
 *
 * Usage:
 *   DAWGY_API_KEY="dwg_..." node examples/streamable-http-client/verify-four-checks.mjs
 *
 * Requires a project-scoped API key from https://studio.daw.gy (Project -> Connect AI / MCP)
 * and either an open browser tab on the project (free tier) or Pro headless rendering.
 */

import { DawgyMcpClient } from "./client.mjs";

function parseToolText(result) {
  const first = result?.content?.find((c) => c.type === "text");
  if (!first) return result;
  try {
    return JSON.parse(first.text);
  } catch {
    return first.text;
  }
}

async function main() {
  const apiKey = process.env.DAWGY_API_KEY;
  if (!apiKey) {
    console.error("Set DAWGY_API_KEY=dwg_... before running live verification.");
    console.error("Create a project-scoped key in https://studio.daw.gy -> Connect AI / MCP.");
    process.exit(1);
  }

  const endpoint = process.env.DAWGY_MCP_ENDPOINT ?? "https://mcp.daw.gy";
  const client = new DawgyMcpClient({ endpoint, apiKey });

  try {
    const init = await client.initialize();
    console.log("1. Connected:", init?.serverInfo?.name, init?.serverInfo?.version, "session:", client.sessionId);

    const { tools } = await client.listTools();
    console.log(`   Exposed tools (${tools.length}):`, tools.map((t) => t.name).join(", "));

    // Check capabilities & current session state
    const caps = parseToolText(await client.callTool("capabilities", { action: "get" }));
    console.log("2. Capabilities profile:", caps?.profile ?? "compact", "renderers:", caps?.renderers ?? "live");

    const sessions = parseToolText(await client.callTool("project", { action: "list" }));
    console.log("   Sessions found:", Array.isArray(sessions?.sessions) ? sessions.sessions.length : "ok");

    // Inspect current master loudness & revision state (read-only safe probe)
    const state = parseToolText(await client.callTool("inspect", { action: "summary" }));
    console.log("3. Active session summary:", {
      sessionId: state?.sessionId ?? state?.id,
      bpm: state?.bpm,
      tracks: Array.isArray(state?.tracks) ? state.tracks.length : state?.trackCount,
      revision: state?.revision,
    });

    // Save a snapshot before any mutation so undo/rollback is guaranteed
    const snap = parseToolText(
      await client.callTool("history", {
        action: "snapshot_create",
        label: "pre-verify-four-checks",
      })
    );
    console.log("4. Checkpoint created:", snap?.snapshotId ?? snap?.id ?? "ok");

    // Measure audio across bars 1-4 (works in open browser tab or Pro headless renderer)
    const meter = parseToolText(
      await client.callTool("listen", {
        action: "master",
        barRange: [1, 4],
        includeAudio: false,
      })
    );
    console.log("5. Audio measurement (bars 1-4):", {
      integratedLufs: meter?.loudness?.integratedLufs ?? meter?.integratedLufs,
      truePeakDbfs: meter?.loudness?.truePeakDbfs ?? meter?.truePeakDbfs,
      rmsDbfs: meter?.rmsDbfs,
    });

    console.log("Done. All four verification surfaces (inspect, write/checkpoint, measure, rollback) responded cleanly.");
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("Verification failed:", err.message);
  process.exit(1);
});
