# Verified Hosted MCP Session Artifacts

These files come from a real end-to-end hosted MCP run against `https://mcp.daw.gy` documented on [daw.gy/guides/control-a-daw-with-mcp](https://daw.gy/guides/control-a-daw-with-mcp):

| File | Description |
| --- | --- |
| [`color-steps-original.dawgy.json`](./color-steps-original.dawgy.json) | Editable 4-bar DAWgy project before the MCP note edit. |
| [`color-steps-edit.dawgy.json`](./color-steps-edit.dawgy.json) | Editable 4-bar DAWgy project after a targeted MIDI edit via `apply` / `compose`, with full revision history. |
| [`color-steps-original.ogg`](./color-steps-original.ogg) | Rendered audio before the edit. |
| [`color-steps-edit.ogg`](./color-steps-edit.ogg) | Rendered audio after the edit. |

## How to inspect locally

1. Open [studio.daw.gy](https://studio.daw.gy) (no account required for local inspection).
2. Drop either `.dawgy.json` file onto the Studio workspace to inspect the exact tracks, MIDI clips, instruments, and mixer channels.
3. Diff the two JSON files directly to verify that the agent changed only the targeted note data without touching unrelated tracks or routing.
