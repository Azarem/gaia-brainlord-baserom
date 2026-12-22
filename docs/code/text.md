# Text

Texts are read byte by byte from the pointer at `$03D4` (`TextStep` and the blocks after it, up to `TextSkip1`). Every text ends with `$F7`. The type is `String` in `us/stringTypes.json`.

## Bytes

| Byte | Meaning | Written as |
|---|---|---|
| `$00`–`$81`, `$83`–`$87` | a character, drawn from the font at `$C7:4000` (`TextDrawChar`; print it with `scripts/analysis/text-glyphs.mjs`) | the character, or `[0A]` for one without a letter of its own |
| `$82` | switches `$03E0` between 0 and 1; used in pairs around words (looks like the highlight) | `[82]` |
| `$88`–`$8F`, `$F0`, `$F1` | a word put together at run time in bank `$7E` (names, numbers) | `[NAM]` for `$88`, else the byte |
| `$90`–`$C8` | dictionary entries of one character and a second mark | the byte |
| `$C9`–`$EF` | the 39 dictionary words | the word |
| `$F2`, `$F3` | in menu texts: flips the next character left-right (`$F2`) or upside down (`$F3`), so `[F2]►` is drawn as ◄ (`MenuDrawItems`). In dialogue `$F3` waits like `$FA`; `$F2` has no code of its own there | the byte |
| `$F4`, `$F8` | not named: `$F4` does nothing here, `$F8` clears 32 bytes at `$7E:3680` | the byte |
| `$F5` n | draws graphic n from `$C7:6200` | `[F5:n]` |
| `$F6` n | calls routine n of the table at `$C2:C49B` ([140 routines](shops-and-arena.md): shops, inns, arena, events) | `[F6:n]` |
| `$F7` | end | `[END]` |
| `$F9` | new line | `[N]` |
| `$FA` | waits for a button | `[WAI]` |
| `$FB` flag, address | goes on at the address if the flag test fails | `[FB:flag,address]` |
| `$FC` flag, address | goes on at the address if the flag test succeeds | `[FC:flag,address]` |
| `$FD` flag | clears the flag | `[FD:flag]` |
| `$FE` flag | sets the flag | `[FE:flag]` |
| `$FF` address | goes on at the address, after closing the box for a moment (`TextJump`) | `[JMP:address]` |

A jump to `$C6:6E84` is ignored.

## The Yes/No box

With flag 0, `$FB` and `$FC` first open the box "Yes / No" (`TextYesNo`, `menu_02C92B`) and wait. The answer is flag 0 itself: set for Yes, clear for No. The box starts on Yes; the cancel button counts as No. Then the usual flag test follows:

| Code | Goes to the address on |
|---|---|
| `[FC:0,address]` | Yes |
| `[FB:0,address]` | No or cancel |

The other answer goes on with the text behind the code.

The status display has its own copies of some characters (`H P M`, a blank, `G L` at `$0A`–`$0F`, `V E` at `$1D`–`$1E`, a second `1 2 3` at `$57`–`$59`). They have no letter in the map, so that every letter stands for one byte.

## Dictionary

Pointer table at `$C6:045C`, entry = byte − `$88`. `scripts/analysis/text-dictionary.mjs` prints it; the 39 words agree with `us/stringTypes.json`.

The game's texts were compressed from left to right: "Cheese" is `Che` + `es` + `e`. `"dictionaryOrder": "leftToRight"` in `us/stringTypes.json` makes the rebuild do the same, so all typed texts are shown as plain text.

Names the game stores without dictionary words (characters, fairies, places, arena fighters: 47 texts) have the type `String!` and end with `!`: they are written as they are. `typeFor` in `scripts/analysis/text-codec.mjs` picks the type.

`node scripts/analysis/check-string-sizes.mjs` finds texts that would not assemble to their own size.

## Where the texts are

| Range | Texts |
|---|---|
| `$D7:0000`–`$D7:FAC9` | dialogue, signs, books, shop and inn texts |
| `$C6:660F`–`$C6:7102` | the last dialogues, messages of the menus and of items |
| `$D2:0527`–`$D2:08AC` | menu texts, then the words of the dictionary |
| `$D2:030D` and on, and the item texts | names and descriptions ([items.md](items.md)) |

The ranges of dialogue and menus hold nothing but texts, one after the other. `scripts/analysis/find-texts.mjs` cuts them up and lists what points at each text (`--list`). The text at `$D7:7F27` crosses a 32 KB page and is therefore written as two parts, `text_177F27` and `text_178000`.

Most single `[END]` texts follow a text that ends with `[JMP:…]` or has its own `[END]`; nothing points at them. About 20 longer texts have no pointer that the script finds (for example `text_171040`, `text_17B8BC`): unused, or reached in a way it does not look for.

## Who points at a text

- **People:** `text_table_050010`, 210 texts by person number. Load event `06` (`event_person`, 200 records) holds the number at +4. The same number selects the look ([object-types.md](object-types.md)). If the text starts with `[FC:flag,$C6:6E84]` or `[FB:flag,$C6:6E84]`, the spawn code (`PersonSpawn`, `Event06Person`) tests that flag first and can leave the person out, so the same line says when a person is there.
- **Signs, books and plaques:** trigger `02` (125 records).
- **Texts on entering a room:** events `1D` and `29`, and `0E` and `18` where the pointer is not zero.
- **Fixed messages:** `text_table_000F86`, 35 texts.
- **Code:** `LDA #word` / `STA $03D4` and `LDA #bank` / `STA $03D6` (91 places). These are still plain numbers in the listing.
- **Other texts:** the jumps `[FB]`, `[FC]`, `[JMP]`.

`$C5:0007` holds the addresses of the two tables.

## Menus

`scripts/analysis/find-menus.mjs` lists the 26 menus with their lines. A menu is one or two parts in the listing:

| Part | Content |
|---|---|
| `menu_…` (`menu_N` for N lines) | bytes from one line to the next, address of the first line in the tilemap copy in bank `$7E`, then one text pointer per line; `$7E:43xx` is a line put together at run time |
| `menu_…_handlers` | code for each line, where the menu has such a table (13 menus) |

`MenuDrawItems` draws the lines, `MenuDrawCursor` the blinking cursor. The windows are in `windows_02A319` (30 records of 10 bytes: width, height, offset in the tilemap, address of the window in the tilemap copy, address where `WindowSaveBehind` saves the screen behind it). `dialogue_box_tiles_02B4E5` is the tilemap of the dialogue box, 28 × 10.

One menu (`menu_01DDB8`: Warp, Escape, Flag, Items, Level, Slow, Time, Set, Task, Sound, Memory) looks like a debug menu. How to open it is not known.

Some menu texts are loaded by code (HP, Power, Guard, Poison, Paralysis, Free). For others, such as "Option", "To whom" and "Is this OK?", the scripts find no pointer. The letters of the status display and the menus are the small font in `uigfx_080000` (`$C8:0000`).

## Japanese ROM

`jp/stringTypes.json` holds the Japanese characters, read from the font at `$C7:4000` (`scripts/analysis/render-font.mjs` draws it). The codes are the same as in the US ROM, with these differences:

| | Japanese ROM |
|---|---|
| Space | `$1F`; `$0D` is a second blank that texts do not use |
| `$97`–`$C8` | one kana with its voice mark (が, ぱ) as a dictionary entry |
| Dictionary | pointer table at `$D7:045C`, 36 words from `$C9` |
| `[F5:n]` | a kanji from `$C7:6200`, 120 of them; shown as the kanji |

`REGION=jp node --env-file=.env.local scripts/analysis/check-jp-text.mjs` reads `$D7:06A0`–`$D7:F40D`: 1,677 texts, all encode back to their own bytes, 8 of them (menu texts) only as `String!`. What else differs is in [us-jp-differences.md](../us-jp-differences.md).

## Codes with operands of their own

Two `[F6:n]` routines read an address from the text (`subTypes` in `us/stringTypes.json`). The byte before the address is always `$FF` and is skipped:

| Code | Address | Effect |
|---|---|---|
| `[F6:6A,FF,@map_entry…]` | a map entry | scene change (`TextFn6ASceneChange` → `TriggerStartSceneChange`) |
| `[F6:6F,FF,@event_list…]` | an `event_person` record | spawns that person (`TextFn6FSpawnPerson` → `PersonSpawn`); the 4 lists are used only by texts |
