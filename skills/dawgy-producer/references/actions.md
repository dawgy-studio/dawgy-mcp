# DAWgy action directory

Compact 2.4.0 snapshot (365 schema keys). Use inspect schema with the exact key. Keys may be operation names or aliases. The selector column shows declared defaults where present. For apply batches put supported operations inside operations and validate first. An index entry alone does not certify execution. Always check the deployed interface.

## capabilities

Start here. Read get and help topic quickstart, then inspect schema for the action index. Probe renderer and recovery before costly jobs. Help is available without a session.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `capabilities` | get | none listed |
| `capabilities.runtime` | runtime | none listed |
| `capabilities.recovery` | recovery | none listed |
| `capabilities.help` | help | none listed |

## project

List sessions before writes. Create fresh without sessionId and verify a new ID. Pin edits by session. Save named versions and confirm head, hash and playback on reopen. A save ID is not a session ID.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `project.inspect` | inspect | none listed |
| `project.summary` | summary | none listed |
| `project.list` | list | none listed |
| `project.save` | save | name |
| `project.open` | open | none listed |
| `project.delete` | delete | none listed |
| `project.export` | export | none listed |
| `project.import` | import | none listed |
| `project.set_info` | set_info | none listed |
| `project.template` | template | templateId |
| `project.templates` | templates | none listed |
| `project.create` | create | name |
| `project.demo` | demo | none listed |
| `project.video_sync` | video_sync | none listed |
| `project.sessions` | sessions | none listed |
| `project.bind` | bind | sessionId |
| `project.saves` | saves | none listed |

## inspect

Discover the action index with schema, then query the exact key for fields, units and examples. Read summary, ranges, state, automation, routing and diffs. Pair linear counts with compose pattern_get.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `inspect.state` | state | none listed |
| `inspect.summary` | summary | none listed |
| `inspect.range` | range | none listed |
| `inspect.entity` | entity | entity |
| `inspect.diff` | diff | none listed |
| `inspect.schema` | schema | none listed |
| `inspect.automation` | automation | none listed |
| `inspect.markers` | markers | none listed |
| `inspect.patterns` | patterns | none listed |
| `inspect.scenes` | scenes | none listed |
| `inspect.launcher` | launcher | none listed |
| `inspect.samples` | samples | none listed |
| `inspect.sample_analysis` | sample_analysis | none listed |
| `inspect.library_stats` | library_stats | none listed |
| `inspect.collections` | collections | none listed |
| `inspect.similar` | similar | none listed |
| `inspect.duplicates` | duplicates | none listed |
| `inspect.sampler` | sampler | none listed |
| `inspect.sampler_mapping` | sampler_mapping | none listed |
| `inspect.track_samples` | track_samples | none listed |
| `inspect.routing` | routing | none listed |
| `inspect.mix` | mix | none listed |
| `inspect.dynamics` | dynamics | none listed |
| `inspect.score` | score | none listed |
| `inspect.surround` | surround | none listed |
| `inspect.video` | video | none listed |
| `inspect.formats` | formats | none listed |
| `inspect.layouts` | layouts | none listed |
| `inspect.loops` | loops | none listed |
| `inspect.instruments` | instruments | none listed |
| `inspect.presets` | presets | none listed |
| `inspect.grooves` | grooves | none listed |
| `inspect.fx` | fx | none listed |
| `inspect.fx_mode` | fx_mode | none listed |
| `inspect.fx_stack` | fx_stack | none listed |
| `inspect.chord_track` | chord_track | none listed |
| `inspect.tempo_map` | tempo_map | none listed |
| `inspect.templates` | templates | none listed |
| `inspect.sessions` | sessions | none listed |

## validate

Check project or proposed edits. Inspect errors and warnings separately from ok. Validation may pass on a silent arrangement. Probe expected-active tracks and the master with listen.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `validate` | project | none listed |
| `validate.proposed` | proposed | none listed |
| `validate.check` | check | none listed |

## apply

Group supported operations into revision-pinned transactions. Use mode validate before explicit commit. Check scope and resulting diff. On unsupported ops use the specialist schema. Script support is runtime dependent.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `apply` | operations | operations |
| `apply.batch` | batch | operations |
| `track.add` | check operation schema | type |
| `track.create` | check operation schema | type |
| `track.update` | check operation schema | trackId |
| `track.delete` | check operation schema | trackId |
| `track.remove` | check operation schema | trackId |
| `track.duplicate` | check operation schema | trackId |
| `arrangement.set` | check operation schema | none listed |
| `sample.assign` | check operation schema | trackId |
| `clip.add` | check operation schema | none listed |
| `clip.sample.add` | check operation schema | none listed |
| `clip.pattern.add` | check operation schema | patternId |
| `asset.register_generated` | check operation schema | assetId |
| `marker.add` | check operation schema | none listed |
| `marker.remove` | check operation schema | none listed |
| `automation.set` | check operation schema | trackId |
| `automation.lane.set` | check operation schema | trackId |
| `automation.mode` | check operation schema | mode |
| `mixer.strip` | check operation schema | none listed |
| `mix.route.set` | check operation schema | sourceId, targetId |
| `master.strip` | check operation schema | none listed |
| `fx.add` | check operation schema | type |
| `fx.node.add` | check operation schema | type |
| `fx.node.update` | check operation schema | nodeId |
| `fx.node.patch` | check operation schema | nodeId |
| `fx.node.remove` | check operation schema | nodeId |
| `fx.remove` | check operation schema | nodeId |
| `fx.stack.set` | check operation schema | none listed |
| `sampler.mapping` | check operation schema | none listed |
| `tempo.set` | check operation schema | bpm |
| `time_signature.set` | check operation schema | none listed |
| `meter.set` | check operation schema | none listed |
| `project.meta` | check operation schema | none listed |
| `note.add` | check operation schema | trackId, midi |
| `note.update` | check operation schema | none listed |
| `note.delete` | check operation schema | none listed |
| `note.scaleDuration` | check operation schema | none listed |
| `drum.hit` | check operation schema | trackId |
| `section.add` | check operation schema | none listed |
| `filter.set` | check operation schema | trackId |
| `chords.generate` | check operation schema | none listed |
| `chord.generate` | check operation schema | none listed |
| `note.quantize` | check operation schema | trackId |
| `note.humanize` | check operation schema | trackId |
| `note.expression` | check operation schema | trackId |
| `note.patch` | check operation schema | trackId, operation |
| `apply.fit_scale` | check operation schema | none listed |
| `groove.apply` | check operation schema | none listed |
| `pattern.set` | check operation schema | patternId |
| `project.info` | check operation schema | none listed |
| `apply.select_track` | check operation schema | trackId |
| `copy.region` | check operation schema | trackId, startBeat, endBeat, destinationBeat |
| `guitar.stroke.insert` | check operation schema | trackId, tuning, frets, strokeDirection, totalSpreadSteps, startStep, durationSteps, velocity |
| `apply.script` | script | script |

## search_library

Search by source role and contrast. Compare packs, instruments, presets, grooves and asset IDs. Check license and attribution before use. Local loops can be empty while bundled search succeeds.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `search_library` | search | none listed |
| `search_library.packs` | packs | none listed |
| `search_library.info` | info | none listed |
| `search_library.similar` | similar | none listed |
| `search_library.duplicates` | duplicates | none listed |
| `search_library.collections` | collections | none listed |
| `search_library.stats` | stats | none listed |
| `search_library.loops` | loops | none listed |
| `search_library.instruments` | instruments | none listed |
| `search_library.presets` | presets | none listed |
| `search_library.grooves` | grooves | none listed |
| `search_library.templates` | templates | none listed |
| `search_library.controller_presets` | controller_presets | none listed |

## audition

Hear samples, slices and instruments before committing. Use compare for matched candidates. Inspect peak protection, achieved levels and tolerance. Lower the shared target when needed. Keep blind labels hidden.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `audition.sample` | sample | none listed |
| `audition.instrument` | instrument | none listed |
| `audition.slice` | slice | none listed |
| `audition.sequence` | sequence | none listed |
| `audition.stop` | stop | none listed |
| `audition.pad` | pad | none listed |
| `audition.compare` | compare | none listed |

## compose

Work with reusable patterns, note and drum editing, chords, expression, guitar strokes and recipe preflight. Read pattern_get for active placements. Shared edits affect repeats. Duplicate for a local response.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `compose.notes` | notes | steps |
| `compose.drums` | drums | none listed |
| `compose.patch` | patch | none listed |
| `compose.chords` | chords | none listed |
| `compose.detect_chords` | detect_chords | none listed |
| `compose.chord_track` | chord_track | none listed |
| `compose.chord_track_set` | chord_track_set | none listed |
| `compose.chord_set_save` | chord_set_save | none listed |
| `compose.arpeggiate` | arpeggiate | none listed |
| `compose.strum` | strum | none listed |
| `compose.guitar_stroke` | guitar_stroke | trackId, tuning, frets, strokeDirection, totalSpreadSteps, startStep, durationSteps, velocity |
| `compose.repeat` | repeat | none listed |
| `compose.expression` | expression | none listed |
| `compose.fit_scale` | fit_scale | none listed |
| `compose.drum_dynamics` | drum_dynamics | lane |
| `compose.pattern_content` | pattern_content | none listed |
| `compose.pattern_get` | pattern_get | none listed |
| `compose.pattern_create` | pattern_create | none listed |
| `compose.pattern_duplicate` | pattern_duplicate | none listed |
| `compose.pattern_rename` | pattern_rename | none listed |
| `compose.pattern_delete` | pattern_delete | none listed |
| `compose.recipe` | recipe | recipe |
| `compose.guitar.stroke.insert` | guitar.stroke.insert | trackId, tuning, frets, strokeDirection, totalSpreadSteps, startStep, durationSteps, velocity |

## arrange

Place clips, sections and markers. Inspect tempo_map, meter, launcher and pattern state. Check exact beat bounds. An empty covering pattern can suppress linear audio. Protect existing placements before changes.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `arrange` | set | none listed |
| `arrange.clip_add` | clip_add | none listed |
| `arrange.clip_update` | clip_update | none listed |
| `arrange.clip_remove` | clip_remove | none listed |
| `arrange.pattern_automation` | pattern_automation | none listed |
| `arrange.add_sample_clip` | add_sample_clip | none listed |
| `arrange.marker_add` | marker_add | none listed |
| `arrange.marker_remove` | marker_remove | none listed |
| `arrange.markers` | markers | none listed |
| `arrange.time_signature` | time_signature | none listed |
| `arrange.tempo_map` | tempo_map | none listed |
| `arrange.tempo_set` | tempo_set | none listed |
| `arrange.count_in` | count_in | none listed |
| `arrange.clip_fades` | clip_fades | none listed |
| `arrange.template` | template | none listed |
| `arrange.templates` | templates | none listed |
| `arrange.copy_region` | copy_region | none listed |
| `arrange.duplicate_track` | duplicate_track | none listed |
| `arrange.scenes` | scenes | none listed |
| `arrange.scene_create` | scene_create | none listed |
| `arrange.scene_update` | scene_update | none listed |
| `arrange.scene_delete` | scene_delete | none listed |
| `arrange.scene_launch` | scene_launch | none listed |
| `arrange.scene_launch_slot` | scene_launch_slot | none listed |
| `arrange.stop_clip` | stop_clip | none listed |
| `arrange.stop_all` | stop_all | none listed |
| `arrange.launcher_quantize` | launcher_quantize | none listed |
| `arrange.follow_action` | follow_action | sceneId, trackId, followAction |
| `arrange.performance_mode` | performance_mode | none listed |
| `arrange.capture_scene` | capture_scene | none listed |
| `arrange.launcher_state` | launcher_state | none listed |
| `arrange.groove` | groove | none listed |
| `arrange.video_sync` | video_sync | none listed |

## edit

Transform existing material with slicing, timing, groove, expression and region edits. Check whole-clip boundaries and local units. Use a reproducible seed when available and compare the original.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `edit` | patch | none listed |
| `edit.slice` | slice | none listed |
| `edit.slice_batch` | slice_batch | none listed |
| `edit.slice_auto` | slice_auto | none listed |
| `edit.speed` | speed | none listed |
| `edit.quantize` | quantize | none listed |
| `edit.humanize` | humanize | none listed |
| `edit.groove_apply` | groove_apply | none listed |
| `edit.groove_extract` | groove_extract | none listed |
| `edit.grooves` | grooves | none listed |
| `edit.strum` | strum | none listed |
| `edit.repeat` | repeat | none listed |
| `edit.arpeggiate` | arpeggiate | none listed |
| `edit.fit_scale` | fit_scale | none listed |
| `edit.expression` | expression | none listed |
| `edit.set_clip_fades` | set_clip_fades | none listed |
| `edit.track_add` | track_add | none listed |
| `edit.track_update` | track_update | trackId |
| `edit.track_remove` | track_remove | none listed |
| `edit.select_track` | select_track | none listed |
| `edit.copy_region` | copy_region | none listed |
| `edit.import_midi` | import_midi | none listed |
| `edit.project_info` | project_info | none listed |
| `edit.drum_dynamics` | drum_dynamics | none listed |
| `edit.pattern_content` | pattern_content | none listed |

## sound_design

Load or map assets, shape instruments and connect FX. Inspect dry and processed paths. Verify decoded audio, zones, mod destinations, bus choice and renderer support before building the arrangement.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `sound_design` | fx_stack_get | none listed |
| `sound_design.fx_stack_set` | fx_stack_set | none listed |
| `sound_design.fx_mode` | fx_mode | none listed |
| `sound_design.fx_engine` | fx_engine | none listed |
| `sound_design.fx_preset` | fx_preset | none listed |
| `sound_design.fx_node_add` | fx_node_add | none listed |
| `sound_design.fx_node_update` | fx_node_update | none listed |
| `sound_design.fx_node_patch` | fx_node_patch | none listed |
| `sound_design.fx_node_remove` | fx_node_remove | none listed |
| `sound_design.fx_connect` | fx_connect | none listed |
| `sound_design.fx_bus_select` | fx_bus_select | none listed |
| `sound_design.fx_bus_update` | fx_bus_update | none listed |
| `sound_design.fx_bus_add` | fx_bus_add | none listed |
| `sound_design.fx_bus_remove` | fx_bus_remove | none listed |
| `sound_design.mod_add` | mod_add | none listed |
| `sound_design.mod_update` | mod_update | none listed |
| `sound_design.mod_remove` | mod_remove | none listed |
| `sound_design.sampler_mapping_get` | sampler_mapping_get | none listed |
| `sound_design.sampler_mapping_set` | sampler_mapping_set | trackId |
| `sound_design.sampler_mapping_import` | sampler_mapping_import | none listed |
| `sound_design.track_samples` | track_samples | none listed |
| `sound_design.assign_sample` | assign_sample | none listed |
| `sound_design.add_sample_clip` | add_sample_clip | none listed |
| `sound_design.load_sample` | load_sample | none listed |
| `sound_design.load_loop` | load_loop | none listed |
| `sound_design.import_sample_audio` | import_sample_audio | none listed |
| `sound_design.create_test_sample` | create_test_sample | none listed |
| `sound_design.isolate_stems` | isolate_stems | none listed |
| `sound_design.load_drum_kit` | load_drum_kit | none listed |
| `sound_design.instruments` | instruments | none listed |
| `sound_design.presets` | presets | none listed |
| `sound_design.instrument_set` | instrument_set | none listed |
| `sound_design.instrument_preview` | instrument_preview | none listed |
| `sound_design.trigger_pad` | trigger_pad | none listed |
| `sound_design.interpret_phrase` | interpret_phrase | instrumentId |
| `sound_design.inspect_performance` | inspect_performance | none listed |
| `sound_design.compare_interpretations` | compare_interpretations | none listed |
| `sound_design.lock_performance_fields` | lock_performance_fields | take, fields |
| `sound_design.set_expression_curve` | set_expression_curve | take, noteId, param, points |
| `sound_design.list_expression_maps` | list_expression_maps | none listed |

## mix

Balance, route and process channels, groups, VCAs, sends and master. Inspect routing, then use mix_report with render true for measured results. Compare at matched gain and check monitor controls.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `mix` | mix_report | none listed |
| `mix.channel_strip` | channel_strip | none listed |
| `mix.master_strip` | master_strip | none listed |
| `mix.send_return` | send_return | none listed |
| `mix.routing` | routing | none listed |
| `mix.dynamics` | dynamics | none listed |
| `mix.track_add` | track_add | none listed |
| `mix.track_update` | track_update | none listed |
| `mix.track_remove` | track_remove | none listed |
| `mix.track_duplicate` | track_duplicate | none listed |
| `mix.group_add` | group_add | none listed |
| `mix.group_update` | group_update | none listed |
| `mix.group_remove` | group_remove | none listed |
| `mix.vca_add` | vca_add | none listed |
| `mix.vca_update` | vca_update | none listed |
| `mix.vca_remove` | vca_remove | none listed |
| `mix.route_set` | route_set | none listed |
| `mix.route_remove` | route_remove | none listed |
| `mix.drum_output` | drum_output | none listed |
| `mix.snapshot_create` | snapshot_create | none listed |
| `mix.snapshot_recall` | snapshot_recall | none listed |
| `mix.surround` | surround | none listed |
| `mix.surround_set` | surround_set | none listed |
| `mix.layouts` | layouts | none listed |

## automate

Draw a lane for a section change or link macros and modulators for evolving tone. Inspect units and precedence first. Verify the movement in a rendered passage.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `automate` | get | none listed |
| `automate.set` | set | none listed |
| `automate.mode` | mode | none listed |
| `automate.clip` | clip | none listed |
| `automate.macro_create` | macro_create | none listed |
| `automate.macro_set` | macro_set | none listed |
| `automate.macro_remove` | macro_remove | none listed |
| `automate.route_set` | route_set | none listed |
| `automate.route_remove` | route_remove | none listed |
| `automate.link` | link | none listed |
| `automate.unlink` | unlink | none listed |
| `automate.mod_add` | mod_add | none listed |
| `automate.mod_update` | mod_update | none listed |
| `automate.mod_remove` | mod_remove | none listed |
| `automate.tempo_get` | tempo_get | none listed |
| `automate.tempo_set` | tempo_set | none listed |

## listen

Compare expected sound at the asset, track, bus and master. Request includeAudio to hear it. Check isSilent before interpreting tone. Use supported stereo quality for spatial decisions. Metrics alone cannot judge the hook.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `listen.listen` | listen | none listed |
| `listen.range` | range | none listed |
| `listen.arrangement` | arrangement | none listed |
| `listen.compare` | compare | none listed |
| `listen.analyze` | analyze | none listed |
| `listen.sample` | sample | none listed |
| `listen.instrument` | instrument | none listed |
| `listen.slices` | slices | none listed |
| `listen.sample_analyze` | sample_analyze | none listed |
| `listen.sample_analysis` | sample_analysis | none listed |
| `listen.dynamics` | dynamics | none listed |
| `listen.mix` | mix | none listed |

## experiment

Isolate a meaningful alternative against one base revision. Compare matched passages, inspect changes and promote only a verified improvement. Check base drift before promotion.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `experiment.variant` | variant | none listed |
| `experiment.list` | list | none listed |
| `experiment.inspect` | inspect | none listed |
| `experiment.diff` | diff | none listed |
| `experiment.compare` | compare | variants |
| `experiment.discard` | discard | none listed |
| `experiment.promote` | promote | none listed |
| `experiment.snapshot_create` | snapshot_create | none listed |
| `experiment.snapshot_recall` | snapshot_recall | none listed |
| `experiment.render` | render | none listed |

## history

Inspect versions and snapshots, compare or recover deliberately. Verify the selected scope before restore or import. Preserve active work and use project save for a named handoff.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `history` | list | none listed |
| `history.save` | save | none listed |
| `history.open` | open | none listed |
| `history.restore` | restore | none listed |
| `history.delete` | delete | none listed |
| `history.snapshot_create` | snapshot_create | none listed |
| `history.snapshot_recall` | snapshot_recall | none listed |
| `history.compare` | compare | none listed |
| `history.export` | export | none listed |
| `history.import` | import | none listed |

## render

Compute scoped previews, masters and stems. Inspect status, quality, tails and cache before retrying. Cache progress does not establish export delivery.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `render` | preview | none listed |
| `render.range` | range | startBeat, endBeat |
| `render.status` | status | none listed |
| `render.render_mix` | render_mix | none listed |
| `render.cancel` | cancel | none listed |
| `render.clear_cache` | clear_cache | none listed |
| `render.mode` | mode | none listed |
| `render.freeze` | freeze | none listed |
| `render.unfreeze` | unfreeze | none listed |
| `render.slice` | slice | none listed |
| `render.master` | master | none listed |
| `render.selection` | selection | none listed |
| `render.stems` | stems | none listed |
| `render.isolate_stems` | isolate_stems | none listed |

## export

Deliver audio, stems, scores, projects or interchange. Probe formats first. Verify revision, artifact or path, byte count, decoded sound and access. Use read_chunk for retrieved artifacts.

| Schema key | Selector or dispatch | Declared required fields |
|---|---|---|
| `export.audio` | audio | none listed |
| `export.stems` | stems | none listed |
| `export.master` | master | none listed |
| `export.selection` | selection | startBeat, endBeat |
| `export.project` | project | none listed |
| `export.daw` | daw | none listed |
| `export.daw_import` | daw_import | none listed |
| `export.midi` | midi | none listed |
| `export.midi_import` | midi_import | none listed |
| `export.score` | score | none listed |
| `export.analysis_midi` | analysis_midi | none listed |
| `export.slice` | slice | none listed |
| `export.multichannel` | multichannel | none listed |
| `export.video_audio` | video_audio | none listed |
| `export.formats` | formats | none listed |
| `export.layouts` | layouts | none listed |
| `export.sampler_mapping` | sampler_mapping | none listed |
| `export.sampler_mapping_import` | sampler_mapping_import | none listed |
| `export.archive` | archive | none listed |
| `export.read_chunk` | read_chunk | artifactId |
