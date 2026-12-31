---
name: dawgy-producer
description: Use for DAWgy MCP production, beat design, arranging, sound selection, mixing, playback diagnosis, editable project saves and delivery. Guides a fresh agent from a creative brief through matched comparisons and verified audio.
version: 2.4.0
---

# Produce with DAWgy

Work like a producer who must hand the session to another engineer. Make a musical choice, hear its effect, and preserve the version that earned the choice. Use only the operations and sources authorized for this task. For an audit or diagnosis, keep existing work read-only unless edits were requested.

## First minute

1. Call `capabilities({"action":"get"})`, `capabilities({"action":"help","topic":"quickstart"})` and `inspect({"action":"schema"})`. Read the live **action names** once. Pick the families that could change this result. Fetch detailed schemas on demand with `inspect({"action":"schema","query":"audition.compare"})`. Use the tool named by the schema. An operation inside apply is a different dispatch path from a specialist action.
2. Check `project({"action":"sessions"})`. For a new song, call create with a unique name, templateId "empty", bind false and a fresh idempotencyKey. Omit sessionId on create. Confirm the returned ID is new. For edits, select the authorized ID. Read inspect summary (`inspect({"action":"summary","sessionId":S})` / `inspect.summary` is the canonical summary; `project({"action":"inspect","sessionId":S})` / `project.inspect` reads the project document envelope; `project.state` is not an action), state as needed, tempo map and compose pattern_get. Record project, session, branch, revision, hash, existing work and locks. Prefer explicit sessionId. Verify the effective binding after open. `dawgy://state` and `capabilities.runtime` require a bound session (`SESSION_REQUIRED` otherwise); when a live tab is attached, `dawgy://state` reports `transport`, `audioContext` and `renderCache` diagnostics.
3. Define the listener experience in a sentence. What will someone remember? What should move them? Where must a singer fit? Capture tempo feel, constraints, references and deliverables. Infer routine details. Clarify only consequential ambiguity. If references matter, extract relationships such as a dry voice over moving ambience. Avoid copying a recording or treating artist names as preset names.
4. Plan backwards from the deliverable. Check renderer and format, permissions, sample rights, time budget, editability and handoff. A requested full song needs a checked full render. A requested diagnosis needs evidence, not a new song.

## Make the first choice count

For open briefs, sketch two distinct production strategies in words. Describe the focal sound, the groove and the contrast that will pay off later. Pick one to test first and state what would make you reject it. A template is useful for a control or an explicitly requested starting point. Check what it actually populated before retaining anything.

Survey search_library stats, packs, instruments, presets and grooves. Search by role and character as well as genre. Local loops may be empty while bundled assets exist. Try unlike candidates, including a playable instrument when expressive control matters. Compare samples with audition compare and instruments with audition instrument or sound_design instrument_preview. Listen dry and in the same context. If peak protection spoils matching, check achievableTargetLufs and withinTolerance, lower the common target and repeat. Keep blind labels and reveal metadata hidden from the judge. Do not let a louder candidate win by default.

Build a short representative passage using the authorized source material. Listen to it. Check expected entrances **and rests** on individual tracks and the master before extending it. If playback fails, stop arranging and use the fault isolation below. If the idea is forgettable, change the source, gesture or rhythmic relationship before adding layers.

## Route work by musical problem

| Need | First path | Alternative or check |
|---|---|---|
| A memorable idea | Compare the lead alone with the full passage. Use compose pattern_get and pattern_duplicate to keep a recognizable core while changing its response. | Inspect chord_track and detect_chords for context. Check contour, rests and return by ear. Scale fit alone cannot judge a hook. |
| Better feel | Isolate anchors in drums and bass. Explore edit grooves, groove_extract and groove_apply. Inspect expression and drum_dynamics. | Try precise edits before humanization. Preserve intentional rests and the singer’s pickup. Compare versions with the same sound. |
| Distinctive tone | Search playable instruments, inspect instrument_set, macros, modMatrix, sample mapping and FX. | Compare a shaped single source against a layered one. Remove the double if it only increases loudness. |
| Development | Duplicate a pattern before a local change. Use arrange markers and clips, scenes for exploration, automate set or macro routes for motion. | Change a role, response or phrase ending between sections. Compare a transition with silence. Verify the final timeline independently of launcher state. |
| Competing parts | Check timing and register before mix channel_strip, drum_output, send_return and routing. | Use groups for shared audio processing, VCAs for linked gain. Verify wet returns and sidechain source. Check mono and the actual vocal if available. |
| Uncertain improvement | Use experiment variant on one base revision, listen compare and inspect diff. | Use a checkpoint and a reversible small edit if variants are unavailable. Promote only a checked winner. |

Use the strongest relevant features. Avoid quotas for tracks, tools or effects. An intentional loop can work. Ask whether the return feels earned and whether anything would be missed if muted. For constrained edits, stay inside the brief.

## Make changes safely

- Check the exact action schema for field names, units, scope and limits. Timeline beats are zero-based quarter-note units. Bar ranges start at one. Pattern steps are local sixteenths. Offsets are seconds. Inspect the tempo map even when the project BPM looks right. Hosted compact reads default to 32 KiB (`maxBytes: 32768`); if `inspect.range` returns `RESULT_TOO_LARGE`, narrow `barRange`/`trackIds`, request a compact projection, or raise `maxBytes` where accepted.
- For batches, send apply operations with explicit mode "validate", then mode "commit" against the same revision and unchanged operations. Use a replay-safe key on the commit. Re-read the actual revision and diff. If a specialist changes state, refresh before the next pinned write. Never copy an illustrative ID or revision.
- Snapshot or save before consequential changes. Treat approval denial and permissions as boundaries. On timeouts inspect state before retrying. Reuse an idempotency key only for the identical logical request.
- If a documented operation fails, inspect the dedicated action. In 2.4.0 `track.duplicate`, `copy.region` and `automation.set` are supported inside apply transactions; the specialist `mix.track_duplicate`, `edit.copy_region` and `automate.set` also work. Check clip boundaries separately.

## Scripted synthesis and large audio import

Use `apply({action:"script",script,seed,dryRun:true,includeAudioPreview:true})` for repeatable bounded JavaScript (≤ 128 KiB) that returns a song built with `daw.project(...)` and optional `daw.audio.sample(...).render(...)` WAV synthesis. Read `inspect({action:"schema",query:"apply.script"})` and inspect dry-run `generatedAssets[].analysis` plus preview output before committing with revision and idempotencyKey.

- **Builder surface.** Song proxy: `drums`, `synth`, `sampler`, `track`, `section`, `marker`, `automation`, `master`, `mix`, `lock`, `rng`, `toRecipe`, `compile`. Track proxy: `hits`, `hit`, `note`, `slide`, `chord`, `chords`, `expression`, `automation`, `fill`, `volume`, `pan`, `send`, `sendToFx`, `fx`, `preset`, `asset`, `rights`, `color`, `role`, `mute`, `solo`, `mapping`.
- **Rights.** Every script track needs rights metadata or commit fails with `RIGHTS_MISSING`: `{status:"cleared",license:"CC0-1.0",permittedUses:["render"]}`.
- **Timing.** `note(bar,"beat:tick",pitch,duration,options)` takes a 1-based bar, a `"beat:tick"` position (e.g. `"1:0"`, `"3:720"`) or `"bar:beat:tick"`, and a slash-fraction duration of a whole note: `"1/1"` whole bar, `"1/4"` beat, `"1/16"` sixteenth, `"1/4."` dotted, `"1/8t"` triplet, or rationals like `"5/16"`; bare `"1"` is rejected. `chord(bar,position,[midi...],duration,options)` accepts MIDI numbers. Drum `hits(bar,lane,steps,options)` uses 16 sixteenth-note steps per bar and accepts fractional 32nd/64th positions (`0.5`, `0.25`); `options.velocity` applies to every hit in that call, so use separate calls for mixed velocities.
- **Processing.** Track `.fx(effect,params)` is chainable and compiles to serial inserts; `song.master({volume,fx:[{type,params}]})` shapes the master. Effect names and parameter ranges come from `dawgy://fx-catalog`. `samplerTrack.mapping({zones})` emits `sampler.mapping.set` (zones with `assetId`, `keyLow/keyHigh`, `velocityLow/velocityHigh`). `song.lock({trackId?,startBar,endBar,reason?})` protects bars; conflicting edits fail with `LOCK_VIOLATION`.
- **DSP toolkit.** Frozen `daw.dsp` exposes `midiToHz`, `blepSaw`, `blepSquare`, `fm`, `adsr`, `pitchEnv`, `createOnePoleLP`, `createOnePoleHP`, `createBiquad`, `createSvf`, `karplusStrong`, `softClip`, `tanhDrive`, `dcBlock`, `fadeEdges` and more documented in the field guide.
- **Limits.** Hard ceilings: 128 KiB script (`SCRIPT_TOO_LARGE`), 8 generated samples, 30 s per sample, 96 kHz max rate, 24 MiB raw PCM (`AUDIO_BUDGET_EXCEEDED`), and execution timeout. Only deterministic `daw.rng`/`ctx.rng` is allowed; `Math.random`, `Date.now`, network, filesystem and timers are blocked.
- **Scope.** Scripts compile to one atomic revisioned transaction. Author against an empty session or explicit target tracks/IDs; do not assume a script merges into or replaces existing tracks. Run `dryRun:true` and inspect the diff before commit.
- **Large audio.** Import external audio with `sound_design({action:"import_sample_audio",sourceUrl|blobSha256,fileName,trackId})`: an SSRF-safe HTTPS `sourceUrl` up to 64 MiB or a pre-uploaded complete cloud `blobSha256` staged through `/api/v1/blobs/initiate` + upload + `/complete`, bypassing the 6 MiB JSON body cap. Prefer these over inline base64.

## When valid clips are silent

Compare source → expected track window → bus → master with listen. Check actual audio loading, instrument mapping, mute/solo, gain, automation, wet paths and overlapping placements. Read both inspect summary and compose pattern_get. Empty pattern placements no longer shadow linear audio in 2.4.0 while deliberate mutes and rests are preserved; for older sessions a scheduled empty pattern could override linear audio. Never delete patterns by default. In an isolated copy, test only the confirmed empty placement, preserve linear clips and compare the same range. Verify all affected parts and one planned rest. When a browser tab is silent, check `dawgy://state` `transport`/`audioContext`/`renderCache` diagnostics and confirm offline render output. A silent signal makes spectral and pitch judgements meaningless.

## Finish and prove it

1. Run validate project and resolve significant findings. Compare hook, verse and transitions at matched playback level. Judge musical identity, groove, vocal space and emotional arc separately from clipping, loudness, phase and tonal balance. Request actual audio for listening. If you only have metrics, say so.
2. Confirm the intended edits reached the head. Save a named version with project save. Verify the save record, session, revision, commit and hash, reopen the intended session when safe and recheck a known passage. A named save can coexist with a draft; a save ID is not a session ID. Avoid reopening over unsaved user changes.
3. Render the requested scope, declare tails and verify time and sound. Use export for the deliverable, export read_chunk for artifact retrieval, and check bytes, container, duration and signal. Verify access before calling something shared. Keep private links private. Compact previews can be mono even when analysis was stereo.
4. Return the playable result or the precise blocker, project name and version, format, credits, material assumptions and remaining concerns. Keep a brief decision record with the objective, alternatives, chosen change, heard result and verification. Avoid unsupported claims about commercial success.

## Learn from the listened comparisons

- A picked guitar lead can have a stronger hook while a sparse strum gives the backing a more finished pocket. Try a believable stroke and a picked answer. Check the ending and the amount of room for a vocalist.
- For a nocturnal brief, audition register, voicing, transient color and timing at the same level. Extra layers can make a minor-key part read brighter. A lower inversion or a softer attack is a useful comparison.
- When the user invites a reimagining, compare a different pulse if it changes the feel. The slower trap rescue in our pilot felt more mature and distinctive to the listener. Preserve fixed tempo, vocal timing and sync constraints whenever those matter to the brief.

## More guidance

Read [the field guide](references/agent-guide.md) for concrete call sequences and [the action directory](references/actions.md) for the whole surface. When resources are unavailable, use capabilities help with session-identity, audio-samples, notes-patterns, guitar-instruments, mixing-fx, export-delivery, recovery, glossary or migration, plus the script topic for `apply.script`. Use inspect schema for current contracts.
