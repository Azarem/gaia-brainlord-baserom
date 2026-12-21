# Room loading (map entry records and room headers)

Status: read from the code 2026-12-21 (`code_08C000`, `$C8:C000`); field roles marked "?" are not confirmed yet. Analysis scripts: `scripts/analysis/walk-map-entries.mjs`, `scripts/analysis/decode-room-maps.mjs`.

## Scene change

A scene change is requested by writing a 24-bit pointer to a **map entry record** into `$03A8`–`$03AA` and setting `$03AC` = 1. Exit objects do this from their exit record (7 bytes: x, y, w, h, then the destination entry pointer at +4; `code_027F84`). `GameSceneRun` sees `$03AC`, `GameSceneReload` sends slot `$0400` back to `GameSceneLoad`, which calls the room loader `code_08C000`.

## Map entry record (23 bytes, bank `$C6`)

793 records: `$C6:06A0` + 23·n (n = 0…748), `$C6:57E1` + 23·n (n = 0…39), `$C6:6535`, `$C6:654C`, `$C6:65A2`, `$C6:65F8`. Each is one way into a room (a door, stair or warp arrival point).

| Offset | Size | Stored in | Meaning |
|---|---|---|---|
| +0 | 1 | `$0399` | ? (id or facing) |
| +1 | 2 | `$0152`, `$0154` | start X |
| +3 | 2 | `$0158`, `$015A` | start Y |
| +5 | 3 | `$03A5` | pointer, bank `$C6` (602 distinct) |
| +8 | 3 | | room header pointer, bank `$C6` (64 distinct rooms) |
| +11 | 3 | `$018E` | pointer, bank `$C5` (280 distinct), used by `code_02186B` |
| +14 | 3 | `$B6` | tile-trigger list, bank `$C5` (41 distinct): 7-byte records ending with `$FFFF`; word 0 = tile position (compared with `$76 & $FEFC`), byte 2 = type, an index into the handler table `$C5:1287` (3-byte code pointers; types 0–51 seen) (`code_027799`, `code_027803`) |
| +17 | 3 | `$B9` | room-load event list, bank `$C5` (328 distinct): 7-byte records ending with `$FFFF`; byte 2 = type, an index into the handler table `$C5:11C4` (types 0–62 seen), each handler called with X = `$0880` at load (`code_027732`) |
| +20 | 1 | `$03B4`–`$03B6` | flags, bits 0–3 |
| +21 | 2 | `$038F` | music track; `$FFFF` = keep the current one (`code_02FDFE` plays it) |

## Room header (55 bytes, bank `$C6`)

64 room headers are reached from the 793 entries.

| Offset | Size | Stored in | Meaning |
|---|---|---|---|
| +0 | 3 | `$D2` | layer 1 map (RLE, below), banks `$D5`/`$D6` |
| +3 | 3 | `$D5` | layer 1 metatiles: 4 cell-type words per metatile (8 bytes; the 2 × 2 cells of a 16 × 16 metatile) |
| +6 | 3 | `$D8` | layer 1 cell tiles: one BG tilemap word per cell type (written to VRAM by `code_08CE0F`/`code_08CE27`) |
| +9 | 3 | `$DB` | layer 2 map (RLE) |
| +12 | 3 | `$DE` | layer 2 metatiles |
| +15 | 3 | `$E1` | layer 2 cell tiles |
| +18 | 12 | | 4 graphics pointers (banks `$CA`–`$D2`), each DMA'd raw, $2000 bytes, to VRAM words `$0000`, `$1000`, `$2000`, `$3000` (`code_08D0F0` / `code_08D163`); 47 distinct, windows overlap |
| +30 | 3 | `$B3` | layer 1 cell properties: one byte per cell type (the field code reads `[$B3]` with the cell type found in the WRAM grid `[$BC]`; low nibble 8 and bits `$8F` ≥ 2 are tested, e.g. `code_008043`) |
| +33 | 3 | | background palette list, bank `$C6`: 8 bytes, one palette id per CGRAM slot (`code_01BF37` → `code_01C4AF` queues them; `code_01C0B7` copies palette id × 32 bytes from `$C1:0000`; sprite palettes use `$C1:2400`, `code_01C0C6`) |
| +36 | 3 | | room init code, bank `$C8` (called through `JumpIndirect82`) |
| +39 | 3 | | optional pointer (bank `$C6`), argument of `code_08DC48` |
| +42 | 3 | | optional code pointer (only `$C3:3096` seen) |
| +45 | 3 | `$0E80` | handler of object slot `$0E80`, bank `$C8` |
| +48 | 3 | | optional pointer; always 0 in the 64 headers (its code path never ran) |
| +51 | 1 | `$03B0`–`$03B2` | flags: bit 0 skips `code_08D5C1`, bit 2 skips `code_08D32C` |
| +52 | 3 | `$0191` | pointer, bank `$C6` |

## Structs

`us/structs.json` types these records, so their pointers are labels in the extracted source:

| Struct | Where | Layout |
|---|---|---|
| `map_entry` | `$C6`, 793 records | Byte, Word X, Word Y, `@map_entry` (+5), `@room_header`, `@list018e` (+11), `@trigger_list` (+14), `@event_list` (+17), Byte flags, Word music |
| `room_header` | `$C6`, 64 records | 11 `@Binary` (maps, tile sets, graphics, cell properties), `@palette_list`, `@Code` init, two raw optional pointers (+39, +42), `@Code` slot handler, 3 zero bytes, Byte flags, `@Binary` (+52) |
| `palette_list` | `$C6` | 8 palette ID bytes |
| `list018e` | `$C5` | 6-byte records (Byte, Byte, Byte, Byte, Word), end word `$FFFF`; copied to `$018E` and read by `code_02186B` |
| `trigger_list`, `event_list` | `$C5` | 7-byte records: Word tile position, then a body (`trigger_body` / `event_body`) whose first byte is the type; end word `$FFFF` |

Record type byte → handler: tile triggers through the table at `$C5:1287`, load events through `$C5:11C4` (3-byte long pointers; `$C5:11C3` is the shared empty handler). The body is a discriminated struct, typed per type where the argument is a pointer:

| Type | List | Body after the type byte | Evidence |
|---|---|---|---|
| `03` `trigger_scene_change` | trigger | Byte, `@map_entry` | handler `code_027F4B` installs `code_027F84` in slot `$0F00`, which copies body +4 (the long) to `$03A8` and sets `$03AC`: the scene change of the first section. 514 records |
| `04` `05` `0B` `19` `21` `23` `25` `2D` `33` | trigger | Byte, `@map_entry` | every argument is a map entry start (handlers not read yet) |
| `02` | trigger | Byte, `@Binary` | 125 records, all pointing into the `$D7` text bank |
| `05` `0B` `19` `23` `33` | event | Byte, `@map_entry` | every argument is a map entry start |
| `1D` `29` `38` | event | Byte, `@Binary` | `$D7` (text bank) or `$C5`/`$C6` data |

Other types keep five raw bytes (`trigger_body`, `event_body`); types `0E` and `18` hold a `$D7` pointer in some records and zero in others. Trigger type `2C` (20 records) has the empty handler in the trigger table.

What the `$018E` list holds is not known yet; its record is only split into fields. Entry +5 usually points at the entry itself.

## Tile sets

In banks `$D5`/`$D6` each tile set is three adjacent tables: metatiles (4 cell-type words each), cell tiles (one tilemap word per cell type) and cell properties (one byte per cell type). The number of cell types is the largest cell-type word in the metatiles + 1, and it sizes both per-type tables: for all 11 layer-1 sets the property table ends exactly where the next map starts. The 4 sets used only by layer 2 have the same three tables (no header points at their property table); the set at `$D5:D1B2` is followed by a 4,096-byte table not yet identified (`$D5:D61A`).

## Layer map compression (RLE)

`code_08D055` reads the map as 16-bit words: metatile id = `w & $1FF`, written `1 + (w >> 9)` times. A layer is 64 × 64 metatiles (4,096 cells), expanded into a 128 × 128 tile map in WRAM (`[$BC]`) through the metatile definitions (`code_08CFE6` layer 1, `code_08D081` layer 2).

Check (`decode-room-maps.mjs`): all 49 distinct maps decode to exactly 4,096 cells with no overrun, and 33 of them end exactly where the next map or a metatile table begins.

## Palettes

Background palettes are 32-byte records at `$C1:0000` + id × 32, sprite palettes at `$C1:2400` + id × 32 (ids are one byte). Where each table ends is not confirmed.

## Graphics windows

The 47 distinct room graphics pointers merge into 13 ranges, one or more per bank (`$CA:0000`–`$CA:D400`, `$CB:0000`–`$CB:8000`, `$CB:9800`–`$CB:D800`, `$CC:0000`–`$CC:6000`, `$CC:9C00`–`$CC:DC00`, `$CD:0000`–`$CD:8000`, `$CD:F000`–`$CE:0000` (wraps to `$CD:0000`), `$CE:3000`–`$CE:E400`, `$CF:0000`–`$CF:8000`, `$D0:1A34`–`$D0:DA34`, `$D1:0000`–`$D1:6000`, `$D2:08AD`–`$D2:68AD`, `$D2:BCAD`–`$D2:FCAD`). A DMA source does not cross a bank: the window at `$CD:F000` continues at `$CD:0000`.
