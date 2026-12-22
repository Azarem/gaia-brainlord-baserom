# Sound

Code: the driver interface at `$C4:8000`–`$C4:89A3` (it calls itself "dboot ver1.03r") and the sound manager at `$C8:B800` ("sndmnger (c)1993 Opus corp."), which queues the requests of the game.

## The sound package

All sound data is one package from `$C4:89A4` to `$C8:AB71`. It uses only the upper half of each bank (`$8000`–`$FFFF`): after `$C4:FFFF` it goes on at `$C5:8000`. Numbers in it are big-endian unless noted. The header holds six 32-bit offsets, counted from the start of the package (`SoundPackageFind`):

| Section | Starts at | Content | Read by |
|---|---|---|---|
| sets | `$C4:89BC` | word: number of sets; per set its size (little-endian word) and three lists of a byte count and bytes: instruments, effects, songs | `SoundSetRead` |
| instruments | `$C4:9440` | word: 71; per instrument offset and size; then 16 bytes per entry, byte 12 = sample | `SoundSendInstruments` |
| samples | `$C4:9A0E` | 54 × 8 bytes: offset (32 bits), size, loop point; then the BRR data | `SoundSendSamples` |
| driver | `$C6:A440` | program for the sound chip: 6,579 bytes to `$0800`, start at `$0812` (little-endian, format of the chip's boot ROM) | `SoundDriverSend` |
| effects | `$C6:BDFC` | word: 77; per effect offset (32 bits), a zero word, size | `SoundSendEffects` |
| songs | `$C6:D3B6` | word: 32; the same as effects | `SoundSendSongs` |

To play a song, `SoundSongSetFind` looks for a set (of 31) that has the song in its third list. If the loaded set does not have it, the whole set is sent to the sound chip: only the instruments, samples, effects and songs it names.

`node --env-file=.env.local scripts/analysis/sound-package.mjs` prints the package; `--list` shows every piece. The pieces fill the range without a gap, except one zero byte after the driver.

## Files

| Files | Content |
|---|---|
| `sound_sets` | header and sets |
| `sound_instruments`, `sound_sample_table`, `sound_song_table` | the tables |
| `sample_00`–`sample_53` | BRR samples |
| `sound_driver` | the sound chip program |
| `sound_effects` | table and data of the 77 effects |
| `song_00`–`song_31` | songs |

Samples 16 and 47 and songs 3 and 21 run over the end of a bank half. Each is one file; the rebuild cuts it (`split` in `us/files.json`).

## Replacing a sample or song

Replace the file; it may have another size. The rebuild keeps the order of the package, moves what follows and writes the new offsets and sizes (`package` and `offsetTable` in `us/files.json`).

- All files together can grow by 3,214 bytes: the zero bytes up to the sound manager at `$C8:B800`, which is why that padding is in no block. Beyond that the rebuild stops with "Unable to match" and `chunk_08B800`.
- One file can have 65,535 bytes at most, and a set has to fit into the memory of the sound chip.
- The loop point of a sample (word at +6 of its entry in `sound_sample_table`) is not changed. Set it by hand.
- The offsets of the effects are all inside `sound_effects`, and those of the instruments inside `sound_instruments`: whoever edits these files keeps them right.
- `sound_sets`, `sound_instruments` and `sound_sample_table` are read without a bank change, so none of them may run over the end of a bank half. They are not marked `split`.

Checked with a longer sample 5 and a longer song 3: the game starts, and the sound chip's memory holds the same samples and title song as with the original ROM, sample 5 in its new length.

## Who asks for a song

The map entry's word at +21 ([room-loading.md](room-loading.md)) and the events `2F` and `30`. In the map entries the low byte is the song and the high byte is a set that holds it (`$1519` = set 21, song 25); `$FFFF` keeps the current song. One entry has `$3030`, which fits no set. The song format itself and the names of the songs are not worked out.
