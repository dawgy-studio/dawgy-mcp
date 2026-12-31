# DAWgy producer field guide

Release 2.4.0 · 18 compact MCP tools over 365 registered action keys. Start here if the personal skill directory is unavailable. All calls below refer to compact MCP tools. Examples use JavaScript-like object notation for readability. They are illustrative requests, not a script to run. S is the confirmed session ID, R the latest inspected revision, T a real track ID, A and B authorized asset IDs, and ops the exact reviewed operation array. Replace variables with actual typed values. Check the active contract, especially on another renderer.

## 1. Route the first request

- **Make a beat.** Decide what will carry the song, what stays out of the vocal’s way and how the first return should feel. Compare two approaches before arranging. Start empty unless the brief or experiment calls for a template.
- **Improve this session.** Capture the original state and an audible baseline. Preserve locked parts. Diagnose the weakest section, isolate a variant, then compare at matched loudness. Do not silently replace the project.
- **Find or develop a sound.** Inspect the catalog and compare assets before editing. A recorded phrase trades flexibility for an existing performance. A playable patch gives control over articulation, duration and response. A hybrid needs a reason for each layer.
- **Mix or master.** Verify inputs and existing routing before changing anything. Compare bypass at similar level. For a mix-only brief, preserve composition and arrangement.
- **Recover or export.** Freeze the target identity first. Do not recompose missing content. Check active sources, expected windows and saved state, then deliver only what was verified.

### Bootstrap

```text
capabilities({action:"get"})
capabilities({action:"help",topic:"quickstart"})
inspect({action:"schema"})
project({action:"sessions"})
```

If a resource URI fails, keep using the topic API. The action index is a menu. Fetch only the detailed contracts needed for the next decision. A tool-wide argument can still be invalid for an action. Check action-level examples and runtime diagnostics. When a tool requires session scope, pass S explicitly through its supported selector. `inspect({action:"schema"})` reports the live action count — currently 365 keys, including operations and aliases; trust the live index over any static prose.

For a new document, first list existing IDs. Never send the current session ID as a creation target.

```text
project({action:"create",name:uniqueName,templateId:"empty",bind:false,idempotencyKey:createKey})
inspect({action:"summary",sessionId:S})
compose({action:"pattern_get",sessionId:S})
inspect({action:"tempo_map",sessionId:S})
```

Proceed only if creation returned a new ID and the inspected target agrees. For an existing document use its authorized ID instead. If a template was requested, inspect tracks, patterns, BPM and actual sound. A template acknowledgment with no tracks calls for diagnosis. Only reapply a template to a verified disposable empty session. Check session scope after open, which may bind despite a requested false value on some paths.

`inspect({action:"summary",sessionId:S})` (action key `inspect.summary`) is the canonical compact summary read (tempo, bars, tracks, revision, hashes). `project({action:"inspect",sessionId:S})` (action key `project.inspect`) reads the project document envelope, and there is no `project.state` action. Treat `inspect({action:"state",sessionId:S})` as the authoritative state read and ignore legacy top-level `state.track` metadata when `state.daw` disagrees; keep `sessionId` explicit and pass explicit `filename`/metadata to exports. `dawgy://state` and `capabilities({action:"runtime"})` require a bound session (`SESSION_REQUIRED` while unbound): bind with `project.create({bind:true})`, `project.bind`, or `project.open`, or pass a supported `sessionId`. When a live browser tab is attached, `dawgy://state` exposes `uiConnected`, `transport` (`isPlaying`, `playheadBeat`, `loopEnabled`), `audioContext` (`state`, sample rate, latencies) and `renderCache` (`performanceMode`, `rendering`, `cachedChunks`) diagnostics; offline `render({action:"master",...})` remains the end-to-end audio proof when a tab is silent.

### Understand the data model

Project = access boundary. Session = editable document. Branch, revision and hash identify a state. A commit records a head. A named save gives a version. A draft may still differ. A pattern is reusable content. A pattern clip schedules it. A linear sample clip references audio. A scene can trigger slots. A channel strip processes a track. A VCA changes linked gains. A group can process summed audio. A render computes sound. An artifact is retrievable output with a lifetime.

## 2. Establish a sound palette before committing

```text
search_library({action:"stats",sessionId:S})
search_library({action:"instruments",sessionId:S})
search_library({action:"grooves",sessionId:S})
search_library({action:"search",sessionId:S,query:roleOrTexture})
search_library({action:"info",sessionId:S,assetId:A})
audition({action:"compare",sessionId:S,candidates:[{assetId:A},{assetId:B}],matchLoudness:true,blind:true,targetLufs:-19,seed:11,includeAudio:true})
```

The target above is an example audition level, never a universal mastering specification. Compare similar roles. Check matchedLufs, withinTolerance, peakProtected and warnings for each candidate. Inspect `achievableTargetLufs` against the requested target; if the quieter candidate is capped, lower the common target for both and repeat. Withhold names and reveal metadata from whoever judges a blind comparison until the comparison is settled. If only metrics return, request playable audio. For playable instruments compare the same authorized passage under equivalent levels and effects. Judge in context, then revisit the dry signal.

Try a deliberate contrast. Compare short against sustained, narrow against wide, recorded against synthesized, clean against unstable. Pick the dimension that matters to the brief. Inspect source key, duration, license and attribution. Search by pack, type, tag or family before concluding the library is empty. In one deployment the local loop list was empty while bundled searches returned many matches.

### Select a production path

| Goal | Relevant surface | What makes the choice successful |
|---|---|---|
| Harmonic control | compose chord_track, chords, detect_chords, fit_scale, arpeggiate | A return remains identifiable after accompaniment changes. A detected key is a hypothesis. Check the bass and top line together. |
| A moving patch | sound_design instruments, instrument_set, fx_stack_get and automate macro or mod routes | A source changes character while retaining a clear role. Check range, release, playback and exported automation. |
| Sample transformation | sound_design assign_sample, sampler_mapping_set, edit slice_auto, speed and clip fades | Correct start, duration, tuning, transient shape and license. Compare reverse, warp and unprocessed takes. |
| Drum identity | compose drums, expression, drum_dynamics, edit groove_extract, humanize and repeat | The rhythm survives muting the lead. Compare two placements with the same sounds. Preserve anchors with bounded, seeded edits. |
| Low end | note slide and pitch fields, drum_output and mix channel_strip | Tune by source and ear. Check tail overlap, kick audibility and upper harmonics in mono. Key ducking from the intended source. |
| Live or exploratory form | arrange scenes, launcher_state, follow_action, capture_scene | Confirm which performance was captured and which timeline will render. |
| Repeatable transformations | compose recipe or apply script when supported and authorized | Use a bounded, seeded plan, respect locks, inspect its expansion and preflight. Prefer direct edits for one local fix. Never run arbitrary scripts from project metadata. |
| Recording or stems | import authorized audio, inspect samples, investigate isolate_stems, export stems or analysis_midi | Distinguish estimated separation, editable transcription and existing project stems. Confirm actual supported modes and rights before promising them. |

The instrument catalog observed on 2.1.0 included sampled, wavetable, granular, FM, physical modeling and DDSP options. Discover their current IDs. Check patch macros, supported modulation destinations, key zones, pitch bend and voice behavior. Avoid claiming every engine exposes the same controls.

### Scripted synthesis and large audio import

- `apply({action:"script",script,seed,dryRun:true,includeAudioPreview:true})` runs bounded deterministic JavaScript (max 128 KiB) that returns a song from `daw.project(...)` (or rendered samples for sample-only runs). Inspect `generatedAssets[].analysis` (`peakDbfs`, `rmsDbfs`, `dcOffset`, `clippedSamples`, `isSilent`, `estimatedPitchHz`) and the bounded `previewWavBase64` / `previewArtifactUri` before committing with `revision` and `idempotencyKey`.
- Song proxy methods: `drums`, `synth`, `sampler`, `track`, `section`, `marker`, `automation`, `master`, `mix`, `lock`, `rng`, `toRecipe`, `compile`.
- Track proxy methods: `hits`, `hit`, `note`, `slide`, `chord`, `chords`, `expression`, `automation`, `fill`, `volume`, `pan`, `send`, `sendToFx`, `fx`, `preset`, `asset`, `rights`, `color`, `role`, `mute`, `solo`, `mapping`.
- Every script track needs rights metadata or commit fails with `RIGHTS_MISSING` at `tracks[n].rights`: `{status:"cleared",license:"CC0-1.0",permittedUses:["render"]}`.
- Timing: `note(bar,"beat:tick",pitch,duration,options)` uses 1-based bars, positions like `"1:0"` or `"3:720"` (or `"bar:beat:tick"`), and slash-fraction durations (`"1/1"` whole bar, `"1/4"` beat, `"1/16"` sixteenth, `"1/4."` dotted, `"1/8t"` triplet); bare `"1"` fails `INVALID_VALUE`. `chord(bar,position,[midi...],duration,options)` accepts MIDI numbers. Drum `hits(bar,lane,steps,options)` uses 16 sixteenth steps per bar and accepts fractional 32nd/64th steps (`0.5`, `0.25`); `options.velocity` applies to that call.
- Chaining: track `.fx(effect,params)` builds serial inserts; `song.master({volume,fx:[{type,params}]})` shapes the master. Effect names and ranges live in `dawgy://fx-catalog`. `samplerTrack.mapping({zones})` emits `sampler.mapping.set` (`assetId`, `keyLow/keyHigh`, `velocityLow/velocityHigh`); `song.lock({trackId?,startBar,endBar,reason?})` protects bars so conflicting edits fail with `LOCK_VIOLATION`.
- Frozen `daw.dsp` toolkit: `midiToHz`, `hzToMidi`, `noteToMidi`, `dbToGain`, `gainToDb`, `clamp`, `lerp`, `panStereo`, `sine`, `saw`, `square`, `triangle`, `polyBlep`, `blepSaw`, `blepSquare`, `fm`, `expDecay`, `adsr`, `pitchEnv`, `white`, `createPinkNoise`, `createBrownNoise`, `createOnePoleLP`, `createOnePoleHP`, `createBiquad`, `createSvf`, `softClip`, `tanhDrive`, `bitcrush`, `dcBlock`, `fadeEdges`, `karplusStrong`.
- Hard ceilings fail closed: 128 KiB script (`SCRIPT_TOO_LARGE`), 8 generated samples, 30 s per sample, 96 kHz max rate, 24 MiB raw PCM (`AUDIO_BUDGET_EXCEEDED`), event/operation budgets and timeout (`TIMEOUT`). Only deterministic `daw.rng`/`ctx.rng` is allowed; `Math.random`, `Date.now`, network, filesystem and timers are blocked.
- Scripts compile to one atomic revisioned transaction; they are authored against an empty session or explicit target tracks/IDs, do not assume they merge into or replace existing tracks, and must be validated with `dryRun:true` and checked with `inspect({action:"diff",changesSinceRevision})` before commit.
- For large external audio call `sound_design({action:"import_sample_audio",sourceUrl|blobSha256,fileName,trackId})`. Hosted imports accept an SSRF-safe HTTPS `sourceUrl` up to 64 MiB or a pre-uploaded complete cloud `blobSha256` staged via `/api/v1/blobs/initiate` + upload + `/complete`, bypassing the 6 MiB JSON body cap. Prefer these over inline base64; imports remain local `user-import` assets.

## 3. Make development audible

Start with a small hook-versus-verse contrast or the equivalent for the genre. Decide what persists, what responds and what disappears. If the lead alone already fills every vocal gap, audition fewer events or a shorter release before reaching for EQ. For a minimalist brief, preserve repetition that improves recognition. For an evolving brief, test a changed articulation or rhythmic role before adding an unrelated layer.

Use experiment variant against one baseRevision to isolate a consequential decision. Compare two versions with the same lead or rhythmic anchor, the same start and stop and matched playback gain. If unavailable, use an authorized copy or reversible checkpoint. An arrangement audition should include the bar before and after the transition. Compare a fill with a clean gap. Capture why the chosen version wins. Keep the original if neither improves it.

### Timeline and operations

A half-open interval [startBeat,endBeat) excludes its end. At constant BPM, dry seconds = beats × 60 / BPM. Integrate the actual tempo map if it changes. Read the meter before converting bars. Sixteenth steps are local to pattern content. Source offsets and fades may be seconds. Use beatStart for clip.sample.add and startBeat/endBeat for a listen range. Never send two aliases for one coordinate. A recipe, a specialist edit and a raw operation may have different shapes.

```text
inspect({action:"schema",query:"clip.sample.add"})
inspect({action:"schema",query:"apply"})
apply({action:"operations",sessionId:S,revision:R,mode:"validate",operations:ops})
apply({action:"operations",sessionId:S,revision:R,mode:"commit",operations:ops,idempotencyKey:commitKey})
inspect({action:"summary",sessionId:S})
```

Stop between validation and commit on errors, scope mismatch, changed revision or unexpected changes. Compare the resulting diff and hash. The second call is conditional, never an automatic continuation. Do not confuse plan mode with validation. Use returned IDs after creation. Aliases inside a batch are not durable track IDs. A separate specialist mutation can advance the revision even if its immediate receipt shows the previous value.

Hosted compact reads without an explicit `maxBytes` use a 32 KiB default (`32768`). `inspect({action:"range",...})` returns `RESULT_TOO_LARGE` with `maxBytes` and `minimumBytes` when a projection exceeds it: narrow `barRange`/`trackIds`, request `responseMode:"compact"`, or pass a higher explicit `maxBytes`. Not every tool accepts `maxBytes`; if an action rejects it, inspect that schema and narrow the request instead.

For guitar, physical strokes (`guitar.stroke.insert` / compose guitar_stroke) use string order and totalSpreadSteps across the stroke. Verify tuning, frets, direction, start, duration, velocity and end clearance. Pitch-sorted strum uses per-note spread and may produce different order on crossed pitches or unisons. For electronic sources, inspect note slide curves, probability and ratchet, then verify local timing through the renderer.

## 4. Diagnose silence before doing more work

```text
validate({action:"project",sessionId:S})
compose({action:"pattern_get",sessionId:S,trackId:T})
inspect({action:"track_samples",sessionId:S,trackId:T})
listen({action:"sample",sessionId:S,assetId:A,includeAudio:true})
listen({action:"listen",sessionId:S,target:"track",trackId:T,startBeat:lo,endBeat:hi,includeAudio:true})
listen({action:"listen",sessionId:S,target:"arrangement",startBeat:lo,endBeat:hi,includeAudio:true})
```

Pick lo and hi from an expected entrance. Include enough context for attacks, latency and tails. A solo probe and an arrangement probe answer different questions. For synthesized content replace source-sample playback with instrument preview and check note range.

| Observation | Inspect next | Protect the session |
|---|---|---|
| Source silent or missing | Asset selector, decoding, import permissions and mapping | Load only an identified source. Rerun validation and sample playback. |
| Source audible, track silent | Linear clips versus usesPatternArrangement, active placement, note and hit counts, instrument initialization, automation, muted bars | Preserve a snapshot. In a disposable copy test removal of only a proven empty covering placement via arrange clip_remove with trackId and pattern clipId. Never clear all patterns. |
| Track audible, master silent | Routing, sends, dry flags, group, VCA, solo, output and renderer support | Trace the first silent bus. Compare bypass on a copy before changing the graph. |
| Every clip starts together | Normalized placement bounds, unit and alias conflicts, duplicate retries | Re-read the scheduled intervals. Fix one clip, verify a planned rest, then extend. |
| Validation passes, export differs | Hash, renderer, cached scope, automation, tail and master settings | Compare the same window across paths. Keep the previous deliverable until the replacement passes. |

Observed control on 2.1.0: three assigned linear clips, structural validation passed, empty pattern placements active, silent master. Removing only those empty placements in a separate test session restored audible audio. In 2.4.0, empty pattern placements no longer shadow linear clips while deliberate mutes and rests are preserved; this remains a diagnostic hypothesis for legacy sessions, not a universal repair. When a browser tab is silent, also check `dawgy://state` `audioContext.state` and `transport` diagnostics before touching project content.

## 5. Mix and review

- Balance the focal element first at a comfortable monitoring level. Verify the groove at low volume. Revisit arrangement conflicts before additive processing.
- Read inspect routing, mix, fx and sound_design fx_stack_get. Use ordered inserts for serial treatment, returns for shared space and graph nodes only where routing warrants them. Check renderer support, latency, bus selection and bypass. A dry bus can defeat an enabled send.
- Use automate set for deliberate arcs, modulation for repeated movement and macros to link related controls. Inspect destinations, units and precedence. Drawn lanes may override a controller. Hear the transition with and without the change.
- Use mix mix_report with render true when measured results are required. Check the entire arrangement and sections with listen. Inspect loudness, true peak, crest, sub balance, width, correlation, stereo and mono. Do not tune to one genre-wide number. Short windows may lack valid dynamics metrics. Ignore spectral results on silence.
- Request quality "studio" when the path supports it for stereo decisions. Check actual audio metadata. Compact audio can be 16 kHz mono while analysis is stereo. Turn off monitor mono or dim before a stereo print if those controls affect rendering.
- Technical check: valid sources, expected sound, duration, no unintended clipping. Musical check: groove, recall, contrast, vocal space, fatigue. Delivery check: requested formats, correct version, credits and recipient access. No metric predicts chart performance.

## 6. Preserve and deliver

```text
inspect({action:"summary",sessionId:S})
project({action:"save",sessionId:S,name:versionName,idempotencyKey:saveKey})
project({action:"sessions"})
project({action:"open",sessionId:S})
inspect({action:"summary",sessionId:S})
validate({action:"project",sessionId:S})
listen({action:"listen",sessionId:S,target:"arrangement",startBeat:lo,endBeat:hi,quality:"studio",includeAudio:true})
```

Use `history({action:"list",sessionId:S})` to review checkpoints and named versions before destructive recovery. Save does not establish a new head by itself. Plan the final meaningful change as an explicit validated commit. Verify commitHash, headCommitHash, revision, projectHash, named save ID/version and draft flag. If they disagree, inspect changes and disclose unresolved state. Avoid dummy edits to force a commit. Session reopen checks current state. To check a specific named version use an unambiguous name and version per schema, without mixing sessionId and name. A save ID is not a session ID; read it back with `project({action:"saves",saveId})` or `project({action:"open",saveId,bind:false})` without mutating the head. Do not restore into active work for verification.

```text
render({action:"status",sessionId:S})
export({action:"audio",sessionId:S,format:"wav24",filename:fileName,tailMode:"auto",includeData:false})
export({action:"read_chunk",sessionId:S,artifactId:artifact,offsetBytes:offset,maxBytes:1048576})
```

Check the target renderer first. An export can render internally. Avoid duplicate expensive bounces. Use no tail for a precise loop only when the boundary is intentional. Compare the end of the last phrase. Job status, draft cache and artifact retrieval are distinct. Follow nextOffsetBytes until hasMore is false. Reconcile counts and checksums. Validate container, sample rate, channels, depth, duration, signal and a decoded passage. Report checks actually performed. Relative paths and expiring artifacts need an authorized delivery route. A preview is useful for review, never an undisclosed substitute for a master. For editable handoff include the requested project or archive, assets, stem policy and attribution. Verify destination access without exposing credentials.

## 7. Recover deliberately

- REVISION_CONFLICT or STALE_CURSOR → re-read and reconcile before deciding whether the edit still applies.
- INVALID_OPERATION or UNKNOWN_ACTION → inspect exact action and specialist alternatives. In 2.4.0 `track.duplicate`, `copy.region` and `automation.set` are supported inside apply transactions; the specialist `mix.track_duplicate`, `edit.copy_region` and `automate.set` also work. Copy whole placements only.
- RESULT_TOO_LARGE → reduce projection, request supported pagination or increase an accepted budget; hosted compact reads default to 32 KiB (`maxBytes: 32768`). Never assume every tool accepts maxBytes.
- HEADLESS_ACTOR_LIMIT → avoid opening more sessions, reuse the pinned target, back off. Never terminate another producer’s actor to free capacity. Opening the project in a signed-in Studio tab connects the live relay and releases the headless actor.
- UI_DISCONNECTED, ACTOR_DISCONNECTED or timeout → check the saved hash, job identity and output before retrying. Reuse a key only for the same logical operation. Avoid duplicate saves or exports. Do not loop on approval denial.
- Missing resource → ask capabilities help for a supported topic. Query inspect schema directly if an action is missing from the guide. Never fabricate a tool or URL.

### Decision note

Record the goal, competing options, chosen action, why it earned the change, the observed result, the remaining limitation and the recoverable version. A useful note is “The wider candidate obscured the pickup at matched level. Kept the dry version and checked the transition in mono.” Use such a note only if the listening happened.

## Play and phrase a part

For recorded guitar, look up the sampled electric DI and nylon instruments with `sound_design.instruments`. On a synth track assigned to one of those instruments, use `compose.guitar_stroke` with a low-to-high fret array. Use null for a muted string. A downstroke starts on the lowest sounding string. Use `compose.strum` to spread existing chord notes by pitch. The stretch across a physical stroke and the gap between successive pitches use different fields.

For a lead, `sound_design.interpret_phrase` offers editable performances from the same notes. Compare articulation, register, timing and how much air the player leaves. Apply a take through the track update contract where available. An active take can replace pattern playback. Read back the part, then audition it against the pocket.

For drums, avoid counting a long row of rests. Use `compose({action:'drums',trackId,hitIndices:{lengthSteps:16,lanes:{kick:[0,10],snare:[4,12]}}})`. Choose a length that fits the session meter. An empty array clears that lane. Existing strings and grids remain available.

## Learn from the listened comparisons

- A picked guitar lead can have a stronger hook while a sparse strum gives the backing a more finished pocket. Try a believable stroke and a picked answer. Check the ending and the amount of room for a vocalist.
- For a nocturnal brief, audition register, voicing, transient color and timing at the same level. Extra layers can make a minor-key part read brighter. A lower inversion or a softer attack is a useful comparison.
- When the user invites a reimagining, compare a different pulse if it changes the feel. The slower trap rescue in our pilot felt more mature and distinctive to the listener. Preserve fixed tempo, vocal timing and sync constraints whenever those matter to the brief.

## Legacy Expert-Profile Migration

The default compact profile is the supported onboarding surface. Legacy expert calls remain only as an explicit compatibility opt-in (`DAWGY_MCP_PROFILE=expert` on stdio, `?profile=expert` or `X-DAwgy-Profile: expert` on hosted HTTP, or `profile: 'expert'` in initialize) and emit a `DEPRECATED_TOOL` warning with replacement metadata. Ask `capabilities({action:"help",topic:"migration"})` for the structured legacy-to-compact map, and use `inspect({action:"schema",query})` for exact current contracts.
