# Brain Lord documentation

What the mapping of the US ROM found out. Everything here was read from the code and data of the ROM or checked in the emulator, unless a page names a guide as its source. Things that are not known are marked as such.

## The program

| Page | About |
|---|---|
| [main-loop.md](code/main-loop.md) | start, interrupts, one frame, the display queues, video memory |
| [room-loading.md](code/room-loading.md) | map entries, room headers, load events, triggers, spawn lists, tile sets, uploads |
| [compression.md](code/compression.md) | the run length code of the room maps, the only compressed data |
| [actor-system.md](code/actor-system.md) | objects: slots, fields, movement, hits |
| [object-types.md](code/object-types.md) | what each object type is, enemy records, drops, sprites |
| [items.md](code/items.md) | items, equipment, jades, magic |
| [shops-and-arena.md](code/shops-and-arena.md) | shop lists, the arena |
| [menus.md](code/menus.md) | windows, menus, the field menu |
| [text.md](code/text.md) | text codes, dictionary, where the texts are |
| [unknown-data.md](code/unknown-data.md) | free space, and data nobody reads |
| [saving.md](code/saving.md) | save files, checks, return points |
| [sound.md](code/sound.md) | the sound package, replacing samples and songs |
| [blocks.md](code/blocks.md) | list of all code and data blocks (generated) |

## Memory and flags

| Page | About |
|---|---|
| [wram-memory-map.md](wram-memory-map.md) | addresses in work RAM and their names |
| [event-flags.md](event-flags.md) | the 1,024 flags, who sets and tests them (partly generated) |

## The game

| Page | About |
|---|---|
| [areas-and-scenes.md](areas-and-scenes.md) | areas, scenes and how they connect (generated) |
| [walkthrough.md](walkthrough/walkthrough.md) | the way through the game |
| [route-and-systems.md](walkthrough/route-and-systems.md) | short route and rules of the game, from the guides |
| [places.md](walkthrough/places.md) | chests, people, texts and enemies by place (generated) |
| [item-locations.md](walkthrough/item-locations.md) | where each thing is found or sold (generated) |
| [reference-tables.md](walkthrough/reference-tables.md) | tables of the guides |
| [walkthrough-crosswalk.md](walkthrough-crosswalk.md) | guide steps next to scenes and flags |

## The Japanese ROM

| Page | About |
|---|---|
| [us-jp-differences.md](us-jp-differences.md) | what differs between the US and the Japanese ROM |

## Notes in the listing

The extracted files carry notes too: a header for each block, a line above each named routine and comments in the code. They live in `notes/` and are changed only with `npm run merge`.
