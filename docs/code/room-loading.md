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
| +14 | 3 | `$B6` | pointer, bank `$C5` (41 distinct) |
| +17 | 3 | `$B9` | pointer, bank `$C5` (328 distinct) |
| +20 | 1 | `$03B4`–`$03B6` | flags, bits 0–3 |
| +21 | 2 | `$038F` | music track; `$FFFF` = keep the current one (`code_02FDFE` plays it) |

## Room header (55 bytes, bank `$C6`)

64 room headers are reached from the 793 entries.

| Offset | Size | Stored in | Meaning |
|---|---|---|---|
| +0 | 3 | `$D2` | layer 1 map (RLE, below), banks `$D5`/`$D6` |
| +3 | 3 | `$D5` | layer 1 metatile definitions: 4 tilemap words per metatile (8 bytes) |
| +6 | 3 | `$D8` | layer 1 metatile attributes: 1 word per metatile (collision?) |
| +9 | 3 | `$DB` | layer 2 map (RLE) |
| +12 | 3 | `$DE` | layer 2 metatile definitions |
| +15 | 3 | `$E1` | layer 2 metatile attributes |
| +18 | 12 | | 4 graphics pointers (banks `$CA`–`$D2`), each DMA'd raw, $2000 bytes, to VRAM words `$0000`, `$1000`, `$2000`, `$3000` (`code_08D0F0` / `code_08D163`); 47 distinct, windows overlap |
| +30 | 3 | `$B3` | pointer, banks `$D5`/`$D6` |
| +33 | 3 | | pointer, bank `$C6`, argument of `code_01BF37` |
| +36 | 3 | | room init code, bank `$C8` (called through `JumpIndirect82`) |
| +39 | 3 | | optional pointer (bank `$C6`), argument of `code_08DC48` |
| +42 | 3 | | optional code pointer (only `$C3:3096` seen) |
| +45 | 3 | `$0E80` | handler of object slot `$0E80`, bank `$C8` |
| +48 | 3 | | optional pointer; always 0 in the 64 headers (its code path never ran) |
| +51 | 1 | `$03B0`–`$03B2` | flags: bit 0 skips `code_08D5C1`, bit 2 skips `code_08D32C` |
| +52 | 3 | `$0191` | pointer, bank `$C6` |

## Layer map compression (RLE)

`code_08D055` reads the map as 16-bit words: metatile id = `w & $1FF`, written `1 + (w >> 9)` times. A layer is 64 × 64 metatiles (4,096 cells), expanded into a 128 × 128 tile map in WRAM (`[$BC]`) through the metatile definitions (`code_08CFE6` layer 1, `code_08D081` layer 2).

Check (`decode-room-maps.mjs`): all 49 distinct maps decode to exactly 4,096 cells with no overrun, and 33 of them end exactly where the next map or a metatile table begins.
