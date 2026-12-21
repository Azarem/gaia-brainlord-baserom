# Brain Lord baserom → current `@gaialabs/core` conventions (migration)

Goal: the repo runs against the current `@gaialabs/core` (1.0.9, linked from `../gaia-core`), every `us/`/`jp/` file uses the current formats, and notes / comments / names / blocks use the `merge` / `names` / `blocks` / `audit` process, exactly as in `gaia-blazer-baserom` (the reference migration is `gaia-blazer-baserom/plans/core-migration.md`).

The repo last matched core ~0.2/0.3 (initial commit, April 2026). This is Phase 0 of `plans/mapping/mapping-action-plan.md`.

## Analysis: what changed in core and what this repo had

| # | Area | Brain Lord before | Current convention | Action |
|---|------|-------------------|--------------------|--------|
| 1 | `stringTypes.json` | already `layers: [{ map }]` | `layers` | none |
| 2 | `labels.json` | `{}` (record) | `Record<address, label>` | none |
| 3 | `DbGameRomModule` | `headers` wired; no `names`, `types`, notes | `names`, `types`, `comments`, `blockNotes`, `partNotes` | wire in `src/index.ts` (done) |
| 4 | `config.json` | header fields present but IOG values: vectors `native_mode_cop_008007` …, `countryCode` 0, IOG SFX block (`sfxLocation` 327680, 60, `Striped`) | real vectors, `countryCode` 1 (US) | rewrite (done) |
| 5 | `snes/` folder | deleted in the working tree (not yet committed by the user); `tsconfig` still included `snes/**` | core exports `snes.addressingModes`, `snes.vectors`, `snes.headers` | drop from `tsconfig` (done) |
| 6 | `mnemonics.json` | 192 SNES register names (same as `snes.vectors`, except IOG aliases `_TM`/`_TS`) | module spreads `snes.vectors` first; file holds game RAM names only | emptied (done) |
| 7 | Type overrides | no `types.json` | `us/types.json` | created empty (done) |
| 8 | Names | none | `us/names/bankNN.json` + `src/names.ts`; only `npm run names` edits them | created (done) |
| 9 | Notes / comments | none | `notes/{blockNotes,partNotes,comments}/bankNN.json`, only `npm run merge` edits them | loader wired; `merge` creates bank files on first use |
| 10 | Line tracking | none | `extract --linetracking` → `; {address}` tags | `extract:lt` script (done) |
| 11 | Extraction hygiene | old `extract` overwrote into `extracted/` | `.extract-state.json` marker + stale sweep; `rebuild` refuses incomplete trees | `src/extract-state.ts` (done) |
| 12 | `rebuildAllContent` | result ignored | returns `{ files, header, romData }` | `rebuild` prints SHA-1/size and writes `rebuilt/layout.json` (done) |
| 13 | CLI | `extract`, `rebuild`; `rebuild-jp` called the US rebuild | `--flag` / `--key=value`, `merge`, `names`, `audit`, `blocks`, `rebuild-jp` → `rebuildJp` | `src/index.ts` from Blazer (done) |
| 14 | Tooling | none | `merge`, `merge-check`, `names-merge`, `transform-guard`, `notes-common`, `extract-state`, `asm-index`, `audit`, `blocks-edit`, `blocks-verify` | copied from Blazer; they read `config.memoryMode`, so HiROM banks work unchanged (`bankShift` 16, `?BANK` = storage bank) |
| 15 | Repo rules | none | `.cursor/rules`: no ad-hoc scripts for notes/names/blocks, **no Python (use Node)**, **no original-vs-rebuilt ROM comparison**, use `rebuilt/layout.json` | copied from Blazer, adapted (done) |
| 16 | `package.json` | named `@gaialabs/iog-baserom`, dead eslint/vitest scripts | own name, Blazer script set | done (eslint/vitest deps dropped; prisma/cuid2/dotenv kept, not used by `src/`) |
| 17 | `us/parts.json` | old-format file, not imported | not used by core | deleted |
| 18 | `jp/` module | shared `us/copdef`, `us/mnemonics`, `us/fileTypes`; `jp/groups.json` = 206 KB stale IOG copy | own files | `jp/copdef.json`, `jp/mnemonics.json`, `jp/fileTypes.json` created; `jp/groups.json` emptied; `jp/config.json` vectors fixed |
| 19 | ROM path | passed on the command line | `.env.local` `ROM_PATH` / `ROM_PATH_JP` (gitignored) | done |

## Checklist

- [x] A1–A7 data files (`config`, `mnemonics`, `types`, names, `parts.json`, `jp/*`)
- [x] B1–B5 `src/index.ts`, `src/names.ts`, ported tools, `package.json`, `tsconfig.json`, `.gitignore`, `.env.local`
- [x] C1 `.cursor/rules` for this repo
- [x] D1 `npm run extract` completes (60 bogus `sfx/*.sfx` swept)
- [x] D2 `npm run extract:lt` completes. No `; {n}` tag appears yet because no block holds code (see Open issue 2)
- [x] D3 `npm run rebuild` completes: 1,572,864 bytes, SHA-1 `e81c5e5c853e887f57d80df6202f8480ff92cb9e`, same in plain and tagged mode. This is the baseline for the next phase (compare rebuilt with rebuilt only)
- [x] D4 `npm run names -- --check` OK (0 names); `npm run audit` runs (no findings)
- [~] D5 `npm run merge -- --check` refuses to run while the tree has no address tags; it becomes usable once Phase 1 maps code
- [~] D6 `npx tsc --noEmit`: TS5097 (`.ts` import extensions) as in Blazer; environment-only, not a data problem
- [~] E1 `npm run extract-jp` completes; `npm run rebuild-jp` fails (Open issue 3)

## Open issues

1. **The exploratory text typing did not rebuild (pre-existing).** With the April files and the April `src/index.ts`, `rebuild` already failed (`Unable to match 1 files: chunk_170000`). Three causes: (a) `chunk_170000` was one 64,202-byte part, and a block part cannot cross a 32 KB page (HiROM bank `$D7` lower/upper half); (b) the `String` type does not round-trip byte for byte (`chunk_120000` rebuilt 1,947 bytes instead of 2,221; the map has 11 characters at two byte values, e.g. space `$0D`/`$1F`, `E` `$1E`/`$24`, and there are dictionaries); (c) the `@String` table at `0x50010` and the `[NXT:@…]` operands point at strings outside every block (e.g. `0x066E83`), which the rebuild cannot resolve. **Resolution taken for the baseline:** the bank-`$D7` part is split at the page boundary into `chunk_170000` / `chunk_178000`, and the four exploratory parts are typed `Binary`. The original typing is kept verbatim in `plans/mapping/exploratory-us-blocks.json` and is restored in mapping Phase 7, once the string type round-trips and every text bank is mapped.
2. **No code mapped yet**, so `extract:lt` emits no tags and `merge --check` cannot run. Expected; Phase 1 adds the first code chunks.
3. **JP rebuild fails** (`chunk_000000 line 413: Unknown COP command 00`): the exploratory `jp/blocks.json` types `0x00010A–0x008000` as `Code`, which is data. The JP module is redone from the US mapping in Phase 13; `rebuild-jp` was never runnable before (it called the US rebuild).
4. **Baserom patches folder** `baserom/` is empty; nothing to migrate.

## Progress log

- 2026-12-20: migration done (rows 1–19); baseline SHA-1 `e81c5e5c…`; open issues 1–3 recorded.
