# DAWgy Studio MCP (`https://mcp.daw.gy`)

Public contract, registry manifest, Agent Skill, client configurations, and Streamable HTTP client for **[DAWgy Studio](https://daw.gy)** — a desktop and mobile browser DAW where AI agents edit real MIDI tracks, instruments, mixer routing, automation, and audio exports over **Model Context Protocol (MCP)**.

- **Hosted MCP endpoint:** `https://mcp.daw.gy` (Streamable HTTP, OAuth 2.1 PKCE or `Bearer dwg_...` project keys)
- **Full guide & interactive docs:** [daw.gy/mcp](https://daw.gy/mcp) · [daw.gy/guides/control-a-daw-with-mcp](https://daw.gy/guides/control-a-daw-with-mcp)
- **DAW interchange guide:** [Move Ableton Live, FL Studio, REAPER, or stem ZIP projects into DAWgy Studio](https://daw.gy/dawproject-reaper)
- **Free live-tab editing:** Connect an agent to any open cloud session in Chrome, Firefox, Edge, or Safari on desktop/mobile for free. **Pro** adds closed-tab headless cloud audio rendering and expanded compute.

---

## Quick Connect

### Claude Code
```bash
claude mcp add --transport http dawgy https://mcp.daw.gy
```

### Claude Desktop / Cursor / Generic Streamable HTTP
```json
{
  "mcpServers": {
    "dawgy": {
      "url": "https://mcp.daw.gy"
    }
  }
}
```

### OpenAI Codex (`~/.codex/config.toml`)
```toml
[mcp_servers.dawgy]
url = "https://mcp.daw.gy"
```

Ready-to-use configs for Claude Code, Claude Desktop, Codex, Cursor, VS Code, and OpenCode live in [`clients/`](./clients).

---

## What Agents Can Control

By default, `https://mcp.daw.gy` exposes **18 compact domain tools** (covering **365 actions**; **192 granular tools** are also documented in the expert profile). Every schema in [`catalog/`](./catalog) is machine-readable and tested in CI.

### Guitar performance and sparse drum patterns

Use `compose.guitar_stroke` on a guitar instrument track to write a physical stroke across a fret shape. Use `compose.strum` to roll existing chord notes by pitch. Hosted MCP also supports `sound_design.interpret_phrase` and `sound_design.compare_interpretations` for editable performance takes.

```js
compose({
  action: "guitar_stroke", trackId: "guitar",
  frets: [null, 0, 2, 2, 1, 0], strokeDirection: "down",
  startStep: 0, durationSteps: 8, totalSpreadSteps: 0.5
})
compose({
  action: "drums", trackId: "drums",
  hitIndices: { lengthSteps: 16, lanes: { kick: [0, 10], snare: [4, 12] } }
})
```

Use `inspect.schema` or the [action registry](catalog/action-registry.json) for the exact fields. The [producer field guide](catalog/agent-guide.md) covers when to strum, how to compare takes, and how to check their effect in the mix.


| Tool | Purpose |
| --- | --- |
| `capabilities` | Probe active profile, available renderers (live tab vs. headless), and quickstart docs |
| `project` | List, create, and pin target sessions by ID and revision |
| `inspect` | Read tracks, clips, patterns, mixer routing, tempo map, and exact action schemas |
| `validate` | Dry-run proposed project edits and report errors/warnings before mutation |
| `apply` | Execute revision-pinned transactional batches (`mode: "validate"` then `"commit"`) |
| `search_library` | Search 299 built-in samples, 18 instruments, presets, drum kits, and grooves by role |
| `audition` | Loudness-matched A/B previews of samples, slices, and playable instruments |
| `compose` | Create and edit reusable MIDI patterns, chords, drum lanes, expression, and guitar strokes |
| `arrange` | Place timeline clips, sections, markers, tempo maps, and scene launcher states |
| `edit` | Slice audio, apply/extract grooves, quantize, humanize, and copy regions |
| `sound_design` | Load assets, edit synth macros/mod-matrix, and wire serial or modular node FX |
| `mix` | Balance channel strips, groups, VCAs, sends/returns, EQ, dynamics, and sidechains |
| `automate` | Write bar/beat automation lanes and macro modulation routes |
| `listen` | Render scoped passages (track/bus/master), measure LUFS / true peak, and inspect audio blocks |
| `experiment` | Branch and compare mix/arrangement variants against a shared base revision |
| `history` | Create snapshots, inspect diffs, and roll back cleanly to any revision |
| `render` | Run scoped previews, full masters, and stem bounces |
| `export` | Export 16/24/32f WAV, FLAC, MIDI, REAPER `.rpp`, `.dawproject`, or stems ZIP |

### Four-check capability summary

For benchmarks and reviewers evaluating DAW MCP servers (writing notes, rendering audio, measuring loudness, undoing edits):

1. **Write editable MIDI/arrangement:** `compose` / `apply` (revision-pinned, dry-run validatable).
2. **Render real audio:** `render` / `listen` (live browser tab free; closed-tab headless Chromium on Pro).
3. **Measure audio programmatically:** `listen` returns integrated LUFS, true peak dBFS, RMS, and optional audio blocks for multimodal models.
4. **Undo / rollback cleanly:** `history` snapshots + content-addressed revision diffs.

See [`examples/streamable-http-client/verify-four-checks.mjs`](./examples/streamable-http-client/verify-four-checks.mjs) to run this verification against your own project, or inspect the committed before/after `.dawgy.json` and `.ogg` artifacts in [`examples/verified-session/`](./examples/verified-session).

---

## Install the `dawgy-producer` Agent Skill

[`skills/dawgy-producer/SKILL.md`](./skills/dawgy-producer/SKILL.md) teaches coding and general-purpose AI agents how to produce music methodically inside DAWgy:

- Loudness-matched blind A/B sound selection (so louder candidates don't win by default)
- Musical fault isolation before piling on extra tracks or FX
- Safe revision-pinned transactional `apply` commits and checkpoints
- Listening checks for entrances, rests, mono compatibility, and transitions

Copy `skills/dawgy-producer/` into your agent's skills directory (`.agents/skills/`, `.claude/skills/`, or `~/.codex/skills/`).

---

## Repository Layout

```text
├── server.json                         # Official MCP Registry manifest (io.github.dawgy-studio/dawgy)
├── catalog/
│   ├── manifest.json                   # Version, counts, protocol version, tool index
│   ├── compact-tools.json              # Full JSON schemas for all 18 default tools
│   ├── tools.json                      # Full JSON schemas for all 192 expert-profile tools
│   ├── prompts.json                    # Built-in MCP prompts
│   ├── resources.json                  # Built-in MCP resources
│   ├── fx-catalog.json                 # DSP FX nodes and parameters
│   ├── actions-summary.json            # Compact action index
│   └── agent-guide.md                  # Tool-calling reference
├── skills/
│   └── dawgy-producer/SKILL.md         # Production methodology Agent Skill
├── clients/                            # Copy-paste configs (Claude, Codex, Cursor, VS Code, OpenCode)
├── examples/
│   ├── streamable-http-client/         # Zero-dependency Node 20+ Streamable HTTP MCP client + verifier
│   └── verified-session/               # Real before/after .dawgy.json projects & .ogg renders
├── src/                                # ESM + TypeScript exports for catalog & client
└── test/contract.test.mjs              # Schema, skill, config, and mock-transport test suite
```

## Verification

```bash
npm test
```

To run the live four-check probe against your own DAWgy cloud project:

```bash
DAWGY_API_KEY="dwg_..." npm run verify:live
```

## License

MIT — see [`LICENSE`](./LICENSE).
