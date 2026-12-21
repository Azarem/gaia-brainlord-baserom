# Brain Lord (US) — complete mapping plan

Status (2026-12-20): **approved by the user; Phase 0 (core migration and tooling) done, see `plans/core-migration.md`. Phase 1 is next.** Written from a read-only pass over this repo (`us/`, `jp/`, `src/`, `extracted/`), the source ROMs (`C:/Games/SNES/Brain Lord (USA).sfc`, `Brain Lord (Japan).sfc`), `gaia-core/docs/rom-mapping-guide.md` and `gaia-core/docs/notes-and-comments.md`. `gaia-blazer-baserom` (latest scripts in `src/`, plan format in `plans/mapping/mapping-action-plan.md`), `gaia-iog-baserom` and `gaia-robotrek-baserom` are the structural references.

Goal: every byte of the US ROM is covered by a `files.json` asset, a `blocks.json` part, an engine-generated region (header/vectors, SFX if any) or documented bank-end filler; every scene's asset list and actor list is a typed, named table; every compressed asset extracts decompressed and rebuilds; then the code is separated into logical blocks, named and documented, and WRAM is named. The JP ROM follows the US mapping in a final phase.

Each phase below ends with a gate and a suggested commit message. Progress is recorded in §12 (never delete rows), open questions as `OQ-…` rows under `plans/extracted-audit/questions/`.

---

## 0. Conventions that apply to every phase (read first)

| Topic | Rule |
|---|---|
| ROM layout | Brain Lord is **HiROM, FastROM** (map mode `$31`), **1.5 MiB = 24 banks of 64 KB** (`$C0`–`$D7`). Every JSON key and every `start`/`end` is a decimal **file offset**. File offset = SNES address − `$C00000` for `$C0`–`$FF`; for the `$00`–`$3F` / `$80`–`$BF` mirrors only `$8000`–`$FFFF` is ROM and offset = `bank × $10000 + addr`. Label suffixes are file offsets in hex. |
| Banks for notes/names | `floor(offset / 65536)` equals the HiROM bank number (`$C0 + n` → `bankNN.json`, NN = `00`–`17`). Unlike Blazer (LoROM), `?BANK nn` and the notes bank are the same number. |
| Layout | This repo uses the Blazer layout: database in `us/` (not `db-us/`), JP in `jp/`, names in `us/names/bankNN.json` merged by `src/names.ts`, notes in `notes/{blockNotes,partNotes,comments}/bankNN.json`. |
| Notes, comments, names | Only `npm run merge -- <spec> [--dry-run]` and `npm run names -- <spec> [--dry-run]`. Regrouping blocks only with `npm run blocks`. No throwaway scripts for notes/names/blocks; if a tool lacks a feature, extend it in `src/` and document it in `gaia-core/docs/notes-and-comments.md`. Specs live in `plans/extracted-audit/{edits,renames,results,questions}/`, one new file per iteration. |
| Analysis scripts | One-off *analysis* (scans, decoders under test, coverage measurement) is allowed, **in Node only (no Python, `.cursor/rules/no-python.mdc`)**, lives in `scripts/analysis/` and never writes `us/`, `notes/` or `extracted/`. |
| Facts | Never invent game facts (names, items, places, NPCs). Names come from the ROM's own text, the manual, or a verified source; otherwise neutral ids (`map_1A`, `npc_1A_03`) plus an `OQ-` row. |
| Git | The agent never commits (rule from `notes-and-comments.md`). Each phase ends with a suggested commit message; the user commits. Ask for a commit before any bulk change. |
| Assembler | `$&` = 2-byte same-bank, `$@` = 3-byte long; read `curated/gaialabs/assembler-syntax.md` (gaia-knowledge) before any asm work. |
| Gate command set | `npm run extract:lt` → `npm run rebuild` → `npm run names -- --check` → `npm run merge -- --check` (from Phase 2 on). A phase is done when all succeed with no new warnings and the phase's own checks pass. |
| SHA-stable gate | The original ROM is **never** compared byte- or location-wise with the rebuilt ROM (`.cursor/rules/no-rom-comparison.mdc`); rebuilt locations come from `rebuilt/layout.json`. Fidelity is proven rebuilt-to-rebuilt instead: the Phase 0 baseline rebuild (everything raw) has SHA-1 `e81c5e5c853e887f57d80df6202f8480ff92cb9e`. While no block is `movable`, every mapping change must keep the rebuild at that SHA-1 (**SHA-stable**): a new type, struct, string type or decompressor that changes it does not round-trip and is wrong. From the first `movable` block on (Phase 9) the packer reorders data, and the gate becomes: identical asm text per label, 0 undefined references, Mesen2 runtime comparison against the previous build. |

---

## 1. Baseline findings (evidence behind the phases)

### 1.1 The ROM

| Field | US | JP |
|---|---|---|
| Title (`$FFC0`) | `BRAIN LORD` | `BRAIN LORD` |
| Map mode (`$FFD5`) | `$31` HiROM FastROM | `$31` |
| Cartridge type | `$02` ROM+RAM+battery | `$02` |
| ROM size code | `$0B` (2 MiB code, 1.5 MiB actual) | `$0B` |
| SRAM size | `$03` (8 KB) | `$03` |
| Country | `$01` (North America) | `$00` (Japan) |
| Licensee | `$B4` (Enix) | `$B4` |
| File size | 1,572,864 | 1,572,864 |

Vectors (identical in US and JP): native COP, BRK, ABORT = `$00:F700`, native NMI = `$00:F74A`, native IRQ = `$00:F701`, emulation RESET = `$00:F7FA`. **`$F700` is a bare `RTI`**: unlike the Quintet games, COP/BRK are not a script dispatch. Brain Lord's actor/event scripting (if any) is a software interpreter that has to be found (Phase 4). The NMI at `$F74A` starts `REP #$30 / PHX / PHY / PHA / SEP #$20 / PHB / LDA #$00 / PHA / PLB`, so the NMI runs with DBR = `$00`.

Bank-end zero filler (upper bound on free space; to be confirmed against code/data): banks `01` 1,792 B, `02` 390, `03` 4,549, `08` 1,552, `0F` 1,414, `12` 1,875, `14` 2,060, `15` 2,485, `16` 1,919, `17` 1,334, others < 470 B; banks `00` and `04`–`07` end with non-zero bytes (no filler).

Quick opcode-pattern scan (hints only, not proof): `STA $2118` (VRAM data) 56× in banks `00`, `01`, `02`, `08`; `STA $4302` (DMA source) 2× in bank `02`; `STA $2140` (APU) 8× in bank `04`; no `STA $2180` (WRAM port). Code is therefore expected mainly in banks `00`–`02`, `04`, `08`; decompressors are likely writing through indexed/long stores into a WRAM buffer, not the WRAM port.

### 1.2 Repo state today

- `us/config.json` is mostly an **IOG copy and partly wrong**: `countryCode` 0 (should be 1), vector names `native_mode_cop_008007`, `native_mode_nmi_00800B`, `native_mode_irq_00800F`, `emulation_mode_reset_008000` (IOG addresses, should be `00F700`, `00F74A`, `00F701`, `00F7FA`), `sfxLocation` 327680 / `sfxCount` 60 / `Striped` (IOG values; the 60 `extracted/sfx/*.sfx` files are almost certainly not SFX), `compression: null`. `jp/config.json` already has the right NMI and reset addresses (misnamed `native_irq_00F74A`).
- `us/blocks.json`: 3 exploratory chunks: `chunk_050000` (16 bytes + `@String` table at `0x50010`), `chunk_120000` and `chunk_170000` (two `String` regions, 2,221 and 64,202 bytes: the text banks). `jp/blocks.json` has a larger exploratory split of bank `00` (12 KB of parts).
- `us/stringTypes.json` has one `String` type (partial character map); `jp/stringTypes.json` has a JP one. `us/structs.json` has 9 placeholder structs (`ini_cmd`, `unk1`–`unk8`, `str_jump`).
- Empty: `files.json`, `groups.json`, `scenes.json`, `overrides.json`, `labels.json`, `copdef.json`, `rewrites.json`, `transforms.json`. No `types.json`, no `names/`, no `notes/`, no `docs/`. `jp/groups.json` (206 KB) is a stale IOG copy (`dark_space`, `bgm_space_beyond_time`).
- `us/fileTypes.json` is the IOG catalog (`Spritemap` struct `&sprite_set`, base 16384, `Meta17`): all compression/headers unverified for this game.
- `package.json` is named `@gaialabs/iog-baserom` and has only `extract`/`rebuild` scripts; `src/index.ts` has none of the Blazer tooling (`merge`, `names`, `audit`, `blocks`, extract-state sweep, `--linetracking`, notes loading). `rebuild-jp` calls the US `rebuild` (bug fixed in Blazer). `.env` holds only a database URL; the ROM path is passed on the command line.
- Working tree: `snes/*.json` are deleted (now provided by `@gaialabs/core` `snes` export) and not yet committed by the user.

### 1.3 Engine constraint found in `gaia-core`

`DbRoot` takes **one** compression provider from `config.compression` (`src/database/root.ts:262`, registry `src/compression/index.ts`, only `QuintetLZ`). If Brain Lord uses more than one algorithm (common: an LZ for graphics plus RLE/tile-map packing), `gaia-core` needs per-file-type (and per-file override) compression selection. This is a `gaia-core` change, planned in Phase 3.

---

## Phase 0 — Core migration and tooling ✅ (2026-12-20)

Migration from the older `gaia-core` conventions to the current ones, with its own record: **`plans/core-migration.md`** (analysis table, checklist, open issues). Summary:

- [x] **0.1 Port the Blazer tooling** (`merge`, `merge-check`, `names-merge`, `transform-guard`, `notes-common`, `extract-state`, `asm-index`, `audit`, `blocks-edit`, `blocks-verify`), Blazer `src/index.ts` (names, types, notes loader, `--linetracking`, stale sweep, `layout.json`, `rebuildJp`), `src/names.ts`, `us/names/bank00.json`, `us/types.json`.
- [x] **0.2 `package.json`** renamed `@gaialabs/brainlord-baserom`, Blazer script set; **`.cursor/rules`** copied (no ad-hoc scripts, no Python, no ROM comparison, use `layout.json`).
- [x] **0.3 ROM paths** in `.env.local` (`ROM_PATH`, `ROM_PATH_JP`); `.gitignore` updated.
- [x] **0.4 IOG leftovers cleared:** `config.json` vectors/country/SFX (US and JP), `mnemonics.json` (registers come from `snes.vectors`), `jp/groups.json`, `us/parts.json`; `jp/` got its own `copdef`/`mnemonics`/`fileTypes`. `fileTypes.json` is still the IOG catalog and is reviewed in Phases 2/3.
- [x] **0.5 Baseline that rebuilds.** The exploratory text parts did not rebuild (pre-existing; see migration Open issue 1). They are typed `Binary` (bank `$D7` split at the page boundary); the original typing is kept in `plans/mapping/exploratory-us-blocks.json` and comes back in Phase 7.
- [x] **0.6 Gate.** `extract`, `extract:lt`, `rebuild` (1,572,864 bytes, SHA-1 `e81c5e5c853e887f57d80df6202f8480ff92cb9e` in plain and tagged mode), `names --check`, `audit`. `merge --check` needs address tags and becomes usable once Phase 1 maps code. JP rebuild still fails (exploratory `jp/blocks.json`, Phase 13).

Suggested commit: `Brain Lord phase 0: migrate to current gaia-core conventions, port Blazer tooling`.

## Phase 1 — Header, vectors, boot path and code-bank census

Reference: guide Phase 1 §1.2–1.4, Phase 2 §2.4–2.5.

- [ ] **1.1 `config.json`:** `countryCode` 1, `makerCode`/`gameCode` from `$FFB0`–`$FFB5` (if the extended header is present), vector label names `native_cop_00F700` (shared RTI), `native_nmi_00F74A`, `native_irq_00F701`, `emulation_reset_00F7FA`; same fix in `jp/config.json`.
- [ ] **1.2 Boot path.** From reset `$00:F7FA`: hardware init, WRAM clear, SPC upload, first DBR/D values, main loop entry. Map as `system/boot_*` blocks. Find the main loop and the per-frame dispatch (state machine: title, field, menu, battle-in-field, shop, cutscene).
- [ ] **1.3 NMI and IRQ.** `$00:F74A` (DMA queues, OAM, scroll, joypad) and `$00:F701`. Record the NMI's DMA queue format: it is the main road to every graphics asset (Phase 2).
- [ ] **1.4 Code-bank census.** Classify every 64 KB bank as code / data / mixed / text / graphics using: the pattern scan (§1.1), `JSL`/`JML` targets reached from the boot path, entropy, and the existing text regions (`$D2`, `$D7`). Output: §1 table "bank → role" with evidence, plus first `blocks.json` chunks covering each code region (big flat `Code` parts; let auto-discovery do the rest, guide §2.6).
- [ ] **1.5 Mesen2 code/data log.** Play title → new game → first town → first dungeon → menu → save, `save_cdl`, and use it to confirm the code banks and catch code reached only through tables (guide §3.5).
- [ ] **1.6 First names** (`npm run names`, `old` = auto label): vectors, boot, main loop, NMI, IRQ, the frame state dispatcher.
- [ ] **1.7 Gate.** Standard gate; SHA-stable rebuild; no garbage opcodes in the code chunks (guide Appendix C).

Suggested commit: `Brain Lord phase 1: header, vectors, boot path, code-bank census`.

## Phase 2 — Binary asset discovery (graphics, palettes, maps, audio)

Reference: guide Phase 1B. This phase finds *where* assets are and *who loads them*; their compression is Phase 3 and their per-scene grouping is Phase 5.

- [ ] **2.1 VRAM/CGRAM/OAM upload routines.** From the 56 `STA $2118` sites, the 2 `STA $4302` sites and the NMI DMA queue (1.3), list every routine that moves data to VRAM/CGRAM/OAM, with its source operand kind (ROM long pointer, WRAM buffer, computed). A WRAM source after a call = a decompressor candidate (→ Phase 3).
- [ ] **2.2 Load-call inventory.** For each upload routine, find its callers and the pointer tables they read. Every ROM pointer found becomes a candidate asset (`start` known; `end` from the size header, the decompressor's consumed length (Phase 3), or the next asset).
- [ ] **2.3 Palettes.** CGRAM writes (`$2121`/`$2122` via DMA): palette tables, per-scene palettes, palette cycling/fade data.
- [ ] **2.4 Sprite graphics and frames.** Player, companions (the "jades"), enemies, NPCs: graphics banks, OAM frame/animation tables, how a sprite set is chosen per scene (feeds Phase 6).
- [ ] **2.5 Fonts and UI.** Font tiles for the dialogue renderer and the menu/HUD, window borders, the title screen.
- [ ] **2.6 Map data.** Tile graphics, metatile/tileset definitions, tilemaps (BG1/BG2/BG3), collision/attribute maps, per-room scroll limits. The loader found here is the entry into Phase 5.
- [ ] **2.7 Audio.** From the 8 APU writes in bank `04`: SPC driver upload, music sequence table, samples (BRR), SFX table. Set `sfxLocation`/`sfxCount`/`sfxType`/`sfxPack` from the real tables, or remove them if the format does not fit the engine's SFX model (then map as `Music`/`Unknown` files and an `OQ-` row for an engine type).
- [ ] **2.8 First `files.json`.** All found assets under a single `system` group with neutral names (`gfx_<offset>`, `pal_<offset>`, `map_<offset>`, `set_<offset>`, `bgm_<nn>`), uncompressed types where the data is raw. Compressed assets are recorded (start + type) but stay `Unknown` until Phase 3.
- [ ] **2.9 Coverage report v1.** Union of blocks, files, text, header, filler → list of unmapped gaps per bank (Blazer §1.1 format) in §1 of this plan.
- [ ] **2.10 Gate.** Standard gate; SHA-stable; extracted raw graphics look right in a tile viewer.

Suggested commit: `Brain Lord phase 2: asset loaders and first files.json`.

## Phase 3 — (De)compression algorithms

Goal: name, specify, implement and round-trip **every** compression scheme the ROM uses, for graphics, tilemaps/tilesets, text (dictionary/DTE) and anything else.

- [ ] **3.1 Find the decompressors.** Candidates from 2.1 (routines whose output buffer is then DMA'd), plus any routine with a bit-reader loop (`ASL`/`ROL` on a control byte with a counter of 8) or a ring buffer. Confirm each with a Mesen2 breakpoint on the routine entry during a scene load: log source pointer, destination, bytes consumed.
- [ ] **3.2 Specify each algorithm** in `docs/code/compression.md`: header (size field, flags), control-bit/byte layout, literal/copy encoding, window size and initial fill, end condition, output target (VRAM direct vs WRAM buffer), and which assets use it. One section per algorithm, each with the routine address (`; {n}` tag) and a worked example from a real asset.
- [ ] **3.3 Check known algorithms first.** Compare against `QuintetLZ` (Brain Lord was built by Produce!, not Quintet, so do not assume) and common SNES LZ/RLE variants documented on Data Crystal / romhacking.net; record what matched or did not.
- [ ] **3.4 Decoder in `scripts/analysis/`** for each algorithm; decode every candidate stream found in Phase 2 and compute its **true compressed end** (consumed length). This fixes every `end` in `files.json` (Blazer needed 223 such fixes).
- [ ] **3.5 `gaia-core` providers.** Implement each algorithm as an `ICompressionProvider` (`expand` + `compact`) in `gaia-core/src/compression/`, registered in `CompressionAlgorithms`. Requirement: the rebuild stays SHA-stable with the asset extracted decompressed (the original stream is re-produced exactly; tested rebuilt-to-rebuilt, plus codec unit tests on synthetic data in `gaia-core/test/`), or, if the original encoder's choices cannot be reproduced, a documented decision to accept a different but valid encoding (needs user approval, see §11).
- [ ] **3.6 Multiple algorithms in one ROM (core change).** If more than one algorithm exists: extend `gaia-core` so `fileTypes.json` entries (and single `files.json` entries) can name their algorithm (`"compression": "<Name>"`), keeping `config.compression` as the default. Add tests in `gaia-core/test/`. The user commits `gaia-core` changes.
- [ ] **3.7 Text compression.** From the dialogue renderer (Phase 7): dictionary/DTE/MTE commands become `dictionaries` in `stringTypes.json` (guide §7B.6), not a compression provider.
- [ ] **3.8 Apply.** Set `config.compression`, the `compressed` flags and `header` sizes in `fileTypes.json`, and the corrected `end` values; `uncompress: true` so extracted files are decompressed.
- [ ] **3.9 Gate.** Every compressed file extracts with no warning; extracted sizes plausible (tiles × 32, maps × 2); rebuild SHA-stable (or the approved exception); tile viewer spot-check per algorithm.

Suggested commit: `Brain Lord phase 3: compression algorithms identified, implemented and round-tripped`.

## Phase 4 — Scene system, script interpreter and engine tables

Brain Lord has no COP dispatch (§1.1), so the "how does a room run" question is answered by its own loader and interpreter.

- [ ] **4.1 Scene/room id.** Find the WRAM variable(s) holding the current map/room id and the routine that changes rooms (door/warp/stairs/cutscene). Name them in `mnemonics.json` with evidence (Phase 10 rules).
- [ ] **4.2 Room loader.** Trace the load from the id to every table it indexes: this yields the **scene table** (one record or pointer per room) that Phase 5 types.
- [ ] **4.3 Event/script interpreter.** Look for a bytecode interpreter (fetch byte, `ASL`, `JMP ($xxxx,X)` or `PEA`/`RTS` dispatch) used by NPCs, cutscenes, chests and doors. If one exists: its command table becomes a struct family (or `copdef.json`-style command table if `gaia-core` can parse non-COP opcodes; otherwise an `OQ-` row and a core feature request), each command's operand size is verified from its handler (Blazer 2.18 method), and the command reference goes in `docs/script/index.md`.
- [ ] **4.4 Object/actor engine.** Object slot array (size, count, fields), spawn routine, per-frame update loop, the per-type handler pointer, collision. Document fields in `docs/code/actor-system.md`; slot fields are not global mnemonics.
- [ ] **4.5 Other engine tables found on the way** (item, weapon/armor, magic, enemy stats, shops, level-up curve, jade stats): record start, record size and reader routine; type them in Phase 8.
- [ ] **4.6 Gate.** Standard gate; SHA-stable.

Suggested commit: `Brain Lord phase 4: room loader, script interpreter and actor engine located`.

## Phase 5 — Scene asset lists

Goal: for every room, the list of assets it loads is a typed table in `blocks.json`, and `files.json`/`groups.json` are organized by location from it.

- [ ] **5.1 Record format.** From the loader (4.2): the per-room record or command list (graphics sets, tileset, tilemaps per layer, palettes, collision map, music id, sprite sets, scroll/bounds, warp table pointer, actor list pointer). Every field width and pointer kind is read from the loader code, never guessed. If the list is a command list with a discriminator byte, use a polymorphic struct (`scene-meta<>` style, guide §7.4); otherwise a flat struct.
- [ ] **5.2 Define the structs** in `structs.json` (`scene-assets`, sub-records) and type the scene pointer table (`&scene-assets` / `@scene-assets`, with bank hints, guide §6.4) in `blocks.json`. Replace the placeholder `unkN` structs as their meaning is confirmed.
- [ ] **5.3 Walk all records** (analysis script): every asset pointer referenced by any room must be a `files.json` entry; every `files.json` entry must be referenced by a room or by known code (Blazer 1.6). Unreferenced assets get an owner or an `OQ-` row (unused data).
- [ ] **5.4 Groups and scenes.** One `groups.json` group per location (town, dungeon, overworld section), `scenes` = room ids with descriptions; `scenes.json` ordered list. Names from the game's own text (location-name table if present, Blazer found one) or neutral ids until Phase 11.
- [ ] **5.5 Reorganize `files.json`** as `group → scene → asset` (shared-in-group under `""`, shared-across under `system`), as Blazer 1.7. Rename assets `<scene>_<role>` once the role is known.
- [ ] **5.6 Warps.** Door/stair/exit tables per room (destination room, position): struct + type; they also confirm room connectivity for the walkthrough.
- [ ] **5.7 Gate.** Standard gate; SHA-stable; every room's asset list extracts as readable records with named targets; scene catalog documented in `docs/areas-and-scenes.md`.

Suggested commit: `Brain Lord phase 5: scene asset lists typed, files grouped by location`.

## Phase 6 — Actor lists (spawns) and actor definitions

Goal: every room's actor list (NPCs, enemies, chests, doors, switches, event triggers) is a typed table, and each list entry points at a named actor definition / behaviour.

- [ ] **6.1 Spawn list format.** From the room loader / spawn routine (4.2, 4.4): entry fields (actor type or definition pointer, x/y, facing, flags, event-flag conditions, script pointer), terminator, and how the list pointer is found (scene record field, parallel table indexed by room id, or script). Struct `actor-spawn` (+ variants via discriminator if needed).
- [ ] **6.2 Actor definition table.** If spawns reference a type id: the type table (sprite set, palette, HP/stats, AI/handler pointer). Type it (`actor-def`), with the handler pointer as `@Code`/`&Code` so the extractor follows into behaviour code.
- [ ] **6.3 Spawn triggers and conditions.** Event-flag gating, kill-count room locks, respawn rules: struct fields documented from code.
- [ ] **6.4 Enemy formations / encounter data** if separate from the spawn list.
- [ ] **6.5 Walk all lists** (analysis script): every room id from Phase 5 has its list located (or a documented "no actors"); per-room counts in `docs/areas-and-scenes.md`.
- [ ] **6.6 Gate.** Standard gate; SHA-stable; spawn lists extract as records; the behaviour code they point at is reached (no unmapped handler targets).

Suggested commit: `Brain Lord phase 6: actor spawn lists and actor definitions typed`.

## Phase 7 — Text and string types

Reference: guide Phase 7B.

- [ ] **7.1 Dialogue renderer.** From a text box on screen back to the string parser: character map (complete the `String` map), terminator, control codes (newline, wait, clear, portrait/speaker, name insert, number print, choices, SFX, jumps), each code's parameters.
- [ ] **7.2 Dictionary/DTE** (from 3.7) as `dictionaries` in `stringTypes.json`.
- [ ] **7.3 Other string systems.** Menu/HUD text, item/spell/enemy name tables, sprite/title text: one string type each with its own delimiter.
- [ ] **7.4 Text banks.** Restore the string typing kept in `plans/mapping/exploratory-us-blocks.json` once the map round-trips (duplicate characters such as space `$0D`/`$1F` must re-encode to their original byte; dictionaries must re-compress identically), map every bank the `@String` table and `[NXT:@…]` operands point into (e.g. bank `$C6`, `0x066E83`), and replace the exploratory `chunk_120000` / `chunk_170000` and the `@String` table at `0x50010` with typed string parts and pointer tables (`&String`/`@String`); every string starts on a pointer target.
- [ ] **7.5 JP string type** (kana/kanji map) in `jp/stringTypes.json`, enough for Phase 13.
- [ ] **7.6 Gate.** Standard gate; SHA-stable; all dialogue reads as text with no raw-byte runs.

Suggested commit: `Brain Lord phase 7: string types, dictionaries and text banks`.

## Phase 8 — Register state, types, structs and pointers (iterative)

Reference: guide Phases 3–6, 7, 8B, 12, 13. Runs as passes over every code chunk; can interleave with Phases 4–7.

- [ ] **8.1 M/X overrides** at entry points reached through tables or indirect jumps (`overrides.json`), found by decode anomalies and confirmed by the CDL/runtime state.
- [ ] **8.2 DBR overrides** (`B`) where code runs with a non-default data bank (NMI uses `$00`; check every `PLB`).
- [ ] **8.3 `types.json`** for auto-discovered pieces the engine types wrong; `Binary` for real blobs.
- [ ] **8.4 Engine data tables** from 4.5 typed with structs; pointer tables with `&`/`@` and bank hints.
- [ ] **8.5 `labels.json`** for split pointers (`^` bank byte + offset word), cross-bank short operands (`$N`) and literals (`#$`); `rewrites.json` for `label-1` return-address pushes.
- [ ] **8.6 Coverage report v2.** Every byte outside filler is a file or a typed part; unmapped list empty except documented filler.
- [ ] **8.7 Gate.** Standard gate; SHA-stable; guide Appendix C "after each extraction pass" checklist clean.

Suggested commit: `Brain Lord phase 8: register state, types, structs and pointer annotations`.

## Phase 9 — Code separation (coagulation)

Reference: guide Phase 9, §9.3a (`audit`, `blocks`); Blazer Pass 3.

- [ ] **9.1 Measure** with `npm run audit` (fan-in, file matrix, hazards).
- [ ] **9.2 Split** big chunks into `system/*` engine blocks, `functions/` shared helpers, per-location actor/behaviour blocks (scene = location from Phase 5), `tables/`, `unused/`, using `npm run blocks` specs (dry-run first).
- [ ] **9.3 Movability.** Mark `movable` only where every reference into the block is long or same-block; record bank-base hazards (Blazer R-2).
- [ ] **9.4 Gate (switches to the text/runtime gate).** `blocks` verification (text per label identical, 0 undefined refs, includes closed, bank checks), `rebuild`, Mesen2 replay of a fixed input recording on the previous and new builds with identical screenshots/OAM/CGRAM at the end.

Suggested commit: `Brain Lord phase 9: engine, shared code and per-location actors separated`.

## Phase 10 — Names and mnemonics

- [ ] **10.1 Names**, high value first, via `npm run names` specs in `plans/extracted-audit/renames/`: vectors and `config.json` labels, boot/main loop/NMI, loaders and decompressors, script interpreter and command handlers, actor engine, shared helpers by caller count, actor behaviours per location.
- [ ] **10.2 Block and part renames** of generic `chunk_`/`code_` names via `blocks` (`rename`) and `names`.
- [ ] **10.3 `mnemonics.json`** (WRAM): rank absolute/long addresses by use count, name only with evidence from the code that writes and reads each address; memory map in `docs/wram-memory-map.md`. Remove any entry copied from another game that does not hold here (the current file holds hardware registers only; check it duplicates nothing from `snes.vectors`).
- [ ] **10.4 Gate.** Standard gate; renames change no ROM bytes (rebuild SHA-1 unchanged against the previous rebuild).

Suggested commit: `Brain Lord phase 10: names and WRAM mnemonics`.

## Phase 11 — Walkthrough and single source of truth

Reference: guide Phase 14. Can start early in parallel (it supplies names to Phases 5, 6, 10).

- [ ] **11.1 `docs/walkthrough/`**: location inventory with room ids, NPC catalog (by room), item/weapon/armor/magic/jade catalogs, bosses with lair rooms and rewards, story/event order, music per room. Sources: the ROM's own text (extracted), the manual, runtime checks in Mesen2; cite the source per fact.
- [ ] **11.2 Event flag reference** from the script interpreter and flag routines.
- [ ] **11.3 Crosswalk** walkthrough names → `groups.json`/`scenes.json` keys (Blazer `docs/walkthrough-crosswalk.md`).

Suggested commit: `Brain Lord phase 11: walkthrough and crosswalk`.

## Phase 12 — Documentation (notes and comments)

Reference: `notes-and-comments.md` (whole document; `merge` only).

- [ ] **12.1 Block notes** for every block (purpose, bank, entry, callers, data formats).
- [ ] **12.2 Part notes** for every named routine and table; templates for wrapper families.
- [ ] **12.3 Inline comments** for engine core, decompressors, interpreter, loaders, by density rules (read first, comment second), one file per verification cycle.
- [ ] **12.4 `docs/`**: `docs/README.md` index, `docs/code/*.md` per subsystem (boot/NMI/main loop, compression, room loading, scene asset lists, actor system and spawns, script commands, text, menus, save, audio, VRAM/DMA), `docs/areas-and-scenes.md`, `docs/wram-memory-map.md`.
- [ ] **12.5 Gate per iteration.** `merge --check` 0 errors/0 orphans, `names --check`, `extract:lt`, `rebuild` SHA-1 unchanged.

Suggested commit (per iteration): `Brain Lord docs I0NN: <subsystem> notes and comments`.

## Phase 13 — Japanese ROM

- [ ] **13.1** Diff US vs JP code banks to build an address crosswalk (equal routines, shifted offsets); port `blocks.json`, `files.json`, structs, overrides to `jp/` (replacing the exploratory `jp/blocks.json` split).
- [ ] **13.2** JP text (from 7.5) and any JP-only data; a stable JP rebuild baseline, then SHA-stable.
- [ ] **13.3** Record US/JP differences (content, fixes) in `docs/us-jp-differences.md`.

Suggested commit: `Brain Lord phase 13: JP database from the US mapping`.

---

## 10. Order and dependencies

```
0 tooling ─► 1 boot/census ─► 2 asset loaders ─► 3 compression ─► 5 scene asset lists ─► 6 actor lists
                     │                                  ▲                 ▲
                     └──────────► 4 room loader / interpreter / actors ───┘
7 text (after 1; dictionary part of 3) · 8 types/overrides (continuous from 1) · 11 walkthrough (parallel from 2)
9 separation (after 5, 6, 7, 8) ─► 10 names ─► 12 docs ─► 13 JP
```

Phases 2, 3 and 4 interleave in practice: a room load (4.2) is the fastest way to see every asset type and every decompressor (2.1, 3.1) in one trace, so the first working session should trace one full room load end to end.

## 11. Decisions needed from the user (as they come up)

1. **Non-reproducible compressor.** If a `gaia-core` encoder cannot reproduce the original compressed bytes, accept a different valid encoding (the rebuild is then no longer SHA-stable and needs a new baseline) or keep them stored compressed (`uncompress: false` for that type)?
2. **`gaia-core` changes** (3.5, 3.6, and a non-COP script-command parser if 4.3 needs one): approve the scope before work starts in that repo; the user commits there.
3. **Bank-end filler / slack**: leave unmapped (recommended, as in Blazer) or map as filler parts.
4. **Naming source** for locations/NPCs where the ROM has no name text: neutral ids, or names from an external guide (which one).

## 12. Progress log

Never delete rows.

| Date | Phase / item | Result | Notes |
|---|---|---|---|
| 2026-12-20 | Plan | written, then approved | baseline in §1 from a read-only pass |
| 2026-12-20 | Phase 0 (core migration + tooling) | done | `plans/core-migration.md`; baseline SHA-1 `e81c5e5c…`; open: JP rebuild (Phase 13), text typing (Phase 7) |
