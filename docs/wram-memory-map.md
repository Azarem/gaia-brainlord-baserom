# WRAM memory map

Addresses in bank `$7E` (`$0000`–`$1FFF` is also visible in the banks `$00`–`$3F`). `us/mnemonics.json` is made from the rows that have a name: `node scripts/analysis/make-mnemonics.mjs`. A name is given only where the code that writes and reads the address shows what it is; the last column names that code.

## Direct page

| Address | Size | Use | Seen in |
|---|---|---|---|
| `$72`–`$7F` | | arguments and scratch values | everywhere |
| `$82`–`$8D` | 3 each | long pointers for arguments (`$82`, `$85`, `$88`, `$8B`) | everywhere |
| `$A5` | 1 | bit 0: set by the NMI, the main loop waits for it | `native_nmi_00F74A`, `MainLoop` |
| `$A9` | 2 | what the player's action does (number of an entry in a routine table) | [room-loading.md](code/room-loading.md) |
| `$AC`, `$AD` | 1 each | text speed and its countdown | `TextStep` |
| `$B3` | 3 | cell properties of the room | `PlayerPushCell` |
| `$BC` | 3 | bank `$7F` buffer (cell map; also the stack of the flood fill) | `emulation_reset_00F7FA`, `ShowConnectedFill` |
| `$C5` | 2 | slot of the object that is running | `MainLoopObjects` |

## Named addresses

| Address | Name | Size | Use | Seen in |
|---|---|---|---|---|
| `$0150` | `room_width` | 2 | always `$0800` | `RoomLoad` |
| `$0152` | `camera_x` | 2 | left edge of the screen in the room | `PlayerCameraFollow`, `ObjectToScreen` |
| `$0154` | `camera_x_prev` | 2 | last value, to see when a new column is needed | `CameraScrollX` |
| `$0156` | `room_height` | 2 | always `$0800` | `RoomLoad` |
| `$0158` | `camera_y` | 2 | top edge of the screen in the room | `PlayerCameraFollow`, `ObjectToScreen` |
| `$015A` | `camera_y_prev` | 2 | | `CameraScrollY` |
| `$015C` | `vblank_queue_read` | 2 | ring `$7E:4380`, `$11` bytes per entry (routine, two pointers, four words), run in vertical blank | `VBlankQueuePush` |
| `$015E` | `vblank_queue_write` | 2 | | `VBlankQueuePush` |
| `$0164` | `vram_word_queue_read` | 2 | ring `$7E:4C00`, 8 bytes per entry (VRAM address, value, VMAIN), at most 6 per frame | `VramWordQueueRun` |
| `$0166` | `vram_word_queue_write` | 2 | | `VramWordPush` |
| `$0168` | `joy_lock_timer` | 2 | frames for which the buttons read as 0 | `JoypadUpdate` |
| `$016A` | `joy_held` | 2 | buttons held | `JoypadEdges` |
| `$016C` | `joy_pressed` | 2 | buttons that went down this frame | `JoypadEdges` |
| `$016E` | `joy_prev` | 2 | held in the frame before | `JoypadEdges` |
| `$0170` | `joy_released` | 2 | buttons that went up this frame | `JoypadEdges` |
| `$0176` | `button_attack` | 2 | button mask, from the key menu | `ButtonsFromKeys` |
| `$0178` | `button_jump` | 2 | | `ButtonsFromKeys` |
| `$017A` | `button_defense` | 2 | | `ButtonsFromKeys` |
| `$017C` | `button_enter` | 2 | | `ButtonsFromKeys` |
| `$017E` | `button_cancel` | 2 | | `ButtonsFromKeys` |
| `$0180` | `button_enter_cancel` | 2 | both together | `ButtonsFromKeys` |
| `$0182` | `key_attack` | 1 | choice in the key menu: 0 A, 1 B, 2 X, 3 Y (`words_001BFC`); starts as B | `KeysDefault` |
| `$0183` | `key_jump` | 1 | starts as A | `KeysDefault` |
| `$0184` | `key_defense` | 1 | starts as Y | `KeysDefault` |
| `$0186` | `key_enter` | 1 | starts as B | `KeysDefault` |
| `$0187` | `key_cancel` | 1 | starts as A | `KeysDefault` |
| `$0188` | `sound_queue_write` | 2 | ring `$7E:5540`, 64 bytes | `SoundQueuePush` |
| `$018A` | `sound_queue_read` | 2 | | `SoundQueueRun` |
| `$018E` | `room_spawn_list` | 3 | pointer to the spawn list | `RoomLoad`, `Event38SpawnListIfFlag` |
| `$0191` | `room_door_list` | 3 | pointer to the door list | `DoorCheck` |
| `$0194` | `player_no_damage` | 2 | while set, `HitPlayer` does nothing; cleared when the button lock ends | `HitPlayer`, `JoypadUpdate` |
| `$0197` | `m7a_shadow` | 2 | mode 7 matrix; `$0199` B, `$019B` C, `$019D` D | `WriteScrollRegisters` |
| `$0199` | `m7b_shadow` | 2 | | `WriteScrollRegisters` |
| `$019B` | `m7c_shadow` | 2 | | `WriteScrollRegisters` |
| `$019D` | `m7d_shadow` | 2 | | `WriteScrollRegisters` |
| `$01B1` | `hdma_enable_next` | 1 | channels for the next frame, cleared when taken | `HdmaTableSwap` |
| `$01B4` | `hdma_enable` | 1 | value written to `HDMAEN` | `HdmaTableSwap` |
| `$01C1` | `debug_flag` | 2 | flag number on the Flag page of the debug menu | `DebugFlagToggle` |
| `$01C4` | `debug_music` | 1 | music number on the Sound page | `DebugMusicPlay` |
| `$01C5` | `debug_sound` | 1 | sound number on the Sound page | `DebugSoundPlay` |
| `$01C6` | `debug_warp` | 2 | place number on the Warp page | `DebugWarp` |
| `$0330` | `sprite_upload_vram` | 2 | one sprite upload per frame: VRAM address | `UploadTileBlock` |
| `$0334` | `sprite_upload_row_size` | 2 | `$0040` = 2 rows of 2 tiles, `$0080` = 4 rows of 4 tiles | `UploadTileBlock` |
| `$0338` | `sprite_upload_source` | 3 | 0 = nothing to do | `UploadTileBlock` |
| `$033C` | `nmi_counter` | 2 | counted by the NMI | `native_nmi_00F74A` |
| `$033E` | `frame_counter` | 2 | counted once per pass of the main loop | `MainLoopObjects` |
| `$0344` | `camera_step_x` | 2 | camera movement of this frame | `CameraScrollX` |
| `$0346` | `camera_step_y` | 2 | | `CameraScrollY` |
| `$035E` | `scroll_new_edges` | 2 | edges to draw: bit 0 left, 1 right, 2 top, 3 bottom | `CameraScrollX`, `CameraScrollY` |
| `$0362` | `bg1_scroll_x` | 2 | | `WriteScrollRegisters` |
| `$0364` | `bg1_scroll_y` | 2 | | `WriteScrollRegisters` |
| `$0368` | `bg2_scroll_x` | 2 | | `WriteScrollRegisters` |
| `$036A` | `bg2_scroll_y` | 2 | | `WriteScrollRegisters` |
| `$036C` | `bg3_scroll_y` | 2 | | `WriteScrollRegisters` |
| `$036E` | `bg3_window_offset_y` | 2 | added to it; moves the windows in and out | `code_000FEF`, `code_001097` |
| `$0370` | `shake_x` | 2 | added to the BG1 scroll | `WriteScrollRegisters`, `code_00A6C7` |
| `$0372` | `shake_y` | 2 | | `WriteScrollRegisters`, `code_028438` |
| `$0374` | `gold` | 3 | at most 9,999,999 | `GoldAdd`, `GoldPay` |
| `$0378` | `play_time_ticks` | 1 | play time: 225 ticks of 16 frames are one minute | `native_nmi_00F74A` |
| `$0379` | `play_time_minutes` | 1 | | `native_nmi_00F74A` |
| `$037A` | `play_time_hours` | 1 | goes back to 0 at 99 | `native_nmi_00F74A` |
| `$037C` | `save_slot` | 2 | file in use, 0 or 1 | `SaveLoad`, `SaveGame` |
| `$037E` | `return_point` | 1 | number of the return point used after a defeat | `PlayerReturn` |
| `$0384` | `object_free_read` | 2 | ring `$7E:8000` of free object slots | `ObjectSpawn` |
| `$0386` | `object_free_write` | 2 | | `ObjectUnlink` |
| `$0388` | `object2_free_read` | 2 | the same for the second list | `ObjectSpawnList2` |
| `$038A` | `object2_free_write` | 2 | | `ObjectDeleteList2` |
| `$038C` | `music_current` | 2 | music word that plays, `$FFFF` = none | `Event30MusicIfFlag`, `RoomLoad` |
| `$038F` | `music_next` | 2 | music word that was asked for | `MusicStopIfChanged`, `RoomLoad` |
| `$0392` | `demo_number` | 1 | which of the three title demos comes next | `code_000B66` |
| `$0394` | `pause_a` | 1 | pause counters. While one is set most objects stand still; `pause_a` also stops the display queue | `MainLoopObjects` |
| `$0395` | `pause_a_change` | 1 | added to it at the end of the frame | `MainLoopObjects` |
| `$0396` | `pause_b` | 1 | | `MainLoopObjects` |
| `$0397` | `pause_b_change` | 1 | | `MainLoopObjects` |
| `$0398` | `effect_count` | 1 | effects that exist | `ObjectInitEffect`, `EffectDelete` |
| `$039B` | `object_count` | 1 | objects in the first list | `code_00C2CE`, `MainLoopObjects` |
| `$039C` | `object_deleted_count` | 1 | subtracted from it once per frame | `MainLoopObjects` |
| `$039D` | `object2_count` | 1 | objects in the second list | `code_00C591`, `MainLoopObjects` |
| `$039E` | `object2_deleted_count` | 1 | | `MainLoopObjects` |
| `$039F` | `hp_shown` | 1 | HP the meter was last drawn for | `PlayerAndCompanionsRun`, `HpDraw` |
| `$03A8` | `map_entry_next` | 3 | pointer to the map entry to load | `RoomLoad` |
| `$03AB` | `return_point_here` | 1 | return point of this place; saving and staying at an inn use it | `SaveGame`, `TextFn08InnArcs` |
| `$03AC` | `scene_reload` | 1 | not 0: load the room of `map_entry_next` | `GameSceneReload` |
| `$03BD` | `nmitimen_shadow` | 1 | registers are written once per frame from these copies | `MainLoop` |
| `$03BE` | `htime_shadow` | 2 | | `MainLoop` |
| `$03C0` | `vtime_shadow` | 2 | | `MainLoop` |
| `$03C2` | `tm_shadow` | 1 | written with `TM`, never read | `Mode7ScreenLoad` |
| `$03C3` | `ts_shadow` | 1 | written with `TS`, never read | `Mode7ScreenLoad` |
| `$03C4` | `inidisp_shadow` | 1 | brightness, bit 7 = screen off | `MainLoop`, `ScreenOffWait` |
| `$03C5` | `fade_step` | 1 | signed step for the brightness, 0 = no fade | `FadeStep` |
| `$03C7` | `joy1_raw` | 2 | controller as read; the demos write their recording here | `ReadJoypad1`, `code_000B66` |
| `$03C9` | `joy1_raw_pressed` | 2 | | `ReadJoypad1` |
| `$03CC` | `cgadsub_shadow` | 1 | | `MainLoop` |
| `$03CD` | `coldata_shadow` | 1 | | `MainLoop` |
| `$03CE` | `shop_list` | 3 | pointer to the shop's list | `ShopListBuild` |
| `$03D1` | `list_count` | 1 | lines in the list that is shown | `ShopListBuild`, `code_00A5C2` |
| `$03D4` | `text_pointer` | 3 | next character of the text | `TextStep` |
| `$03D7` | `text_column` | 1 | | `TextCharAddress` |
| `$03D8` | `text_line` | 1 | 0–3 | `TextCharAddress`, `TextNewLine` |
| `$03DB` | `text_state` | 1 | bit 0: the text has ended; bit 1: it waits for a routine called with `$F6` | `TextEnd`, `TextCallRoutine` |
| `$03E0` | `text_highlight` | 1 | switched by character `$82` | `TextHighlight` |
| `$03E1` | `text_routine_state` | 1 | 1 = the routine called with `$F6` runs, 2 = the text ends with it | `TextCallRoutine` |
| `$046A` | `camera_lock` | 2 | not 0: the camera does not follow the player | `PlayerCameraFollow` |
| `$0896` | `barrier_capsule_on` | 1 | player +`$16`: the Barrier Capsule works | `ItemBarrierCapsule` |
| `$0897` | `power_capsule_on` | 1 | player +`$17`: the Power Capsule works | `ItemPowerCapsule` |
| `$08A1` | `player_x` | 2 | field +`$21` of the player's slot | `PlayerFollowObject` |
| `$08A4` | `player_y` | 2 | field +`$24` | `PlayerFollowObject` |
| `$08BB` | `player_guard` | 1 | field +`$3B`; raised by the Drop of Protect | `ItemDropOfProtect`, `PlayerDefensePower` |
| `$08C2` | `player_hp` | 2 | field +`$42` | `HitPlayer`, `HpDraw` |
| `$08C4` | `player_hp_max` | 2 | field +`$44` | `HpAddOne`, `HpDraw` |
| `$08CA` | `player_power` | 2 | field +`$4A`; raised by the Source of Power | `ItemSourceOfPower`, `PlayerAttackPower` |
| `$08DC` | `player_condition` | 2 | field +`$5C`: bit 15 poisoned, 14 numbed (cured by the two herbs), 13 defense doubled, 12 attack doubled | `PlayerAttackPower`, `PlayerDefensePower` |
| `$08F2` | `tile_anim_pause` | 1 | not 0: the animated background tiles stand still | `TileAnimRun` |

## Objects and items

| Address | Use |
|---|---|
| `$0400`, `$0480`–`$0800` | nine fixed object slots of `$80` bytes ([actor-system.md](code/actor-system.md)) |
| `$0880` | the player's slot |
| `$0900` | jade 1: id, level; `$0901` is the level |
| `$0910` | 16 bytes: magic owned |
| `$0920` | 48 words: items owned ([items.md](code/items.md)) |
| `$0A00`, `$0A80`, `$0B00`, `$0B80` | companions and their helpers |
| `$0C00`–`$0E00`, `$0E80` | more fixed slots |
| from `$0F00` | object list, 28 slots |
| from `$2A00` | second object list |

## Buffers

| Address | Use |
|---|---|
| `$0300`, `$0318` | sprite piece queue of this frame and the next (`CommitVramDmaQueue`) |
| `$2800` | palette buffer |
| `$4180` | palette slots ([room-loading.md](code/room-loading.md)) |
| `$4380` | queue of routines for the vertical blank, `$880` bytes |
| `$4C00` | queue of single VRAM words, `$800` bytes |
| `$5540` | sound queue, 64 bytes |
| `$8000` | ring of free object slots |
| `$8158` | event flags, bit array ([event-flags.md](event-flags.md)) |
| `$81D8` | copy of the room's spawn list, 7 bytes per record |
| `$8C00`–`$97FF` | tables for HDMA, two sets used in turn (`HdmaTableSwap`) |
| `$A000` | tile map of the text layer, `$800` bytes |

## Used, but not named

`$03A3` (written by the scripted sequences, read by the player's movement), `$037B`, `$0460`, `$0470` (stops the button reading), `$08D5` (chosen companion), `$08E2`, `$08EE` (player fields +`$62`, +`$6E`).
