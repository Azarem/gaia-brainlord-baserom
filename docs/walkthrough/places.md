# Places: chests, people, texts and enemies

Written by `scripts/analysis/place-catalog.mjs` from the ROM; the scenes are those of [areas-and-scenes.md](../areas-and-scenes.md), the step-by-step route is [walkthrough.md](walkthrough.md). The source of every fact here is the ROM.

- A scene has several event lists, so a chest or person can appear in more than one of them; each is shown once.
- "Cell" is the raw position word of the record.
- Chest n sets flag 200 + n when it is opened (`ChestOpen`); its content is entry n of `words_055576`.
- A person is one number of `text_table_050010`. "Begins with" is the first text found in its branches; the flags are those its texts test, set or clear.
- Objects are the types of [object-types.md](../code/object-types.md), with the number of records in all spawn lists of the scene.

## Entered by code, not through a door

### start

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $5AE0 | Warriors Sorcerers Wanted! The northern highway in Arcs … | – | tests 12 13 14 19 24 |

### cutscene_065

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 133 | $461C | Father, when will you be back? | scene change | tests 133 134; sets 32 36 37 40 41 42 |
| 134 | $4420 | . You're a strong boy. It might be a long journey, will … | scene change | tests 133 134 |

### restaurant

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 200 | $5C30 | Kashian: That doesn't sound right....! | scene change | tests 0 2 200 201 202 203 204 |
| 201 | $683C | – | – | – |
| 202 | $6A3C | – | – | – |
| 203 | $6840 | – | – | – |
| 204 | $6844 | – | – | – |

## Arcs

### arcs

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 5 | $2E40 | This road goes to Toronto, but recently Monsters have … | – | tests 11 14 111 |
| 6 | $2C3C | Going to Toronto? I've heard stories. There are lots of … | – | tests 102 111 |
| 10 | $1C18 | Recently Monster s have been spotted very close to town. … | – | tests 11 112 |
| 25 | $1840 | Rein: . Haven't you heard? There's an old man in the … | – | tests 132 |
| 34 | $1044 | The Tower of Light is to the northeast. There are many … | – | tests 17 |
| 35 | $1040 | If you're going to the Tower of Light , talk to Marlon … | – | tests 17 |
| 40 | $1E38 | Rein: Strange, isn't it? There must be an arms dealer … | – | tests 0 2 20 22 |
| 52 | $243C | Have you met the Travel Agent who's come to town? If you … | – | tests 11 14 |
| 131 | $2C40 | Rein: I'm going to Toronto . My fiance is waiting for … | – | tests 0 2 5 112 131; sets 110 111; clears 112 |

### arcs_interiors

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 3 | $1A54 | Ferris: What? You came here too? Before your journey … | – | tests 20 |
| 4 | $60C0 | Welcome. | inn (Arcs) | clears 27 |
| 7 | $2EE8 | Will you do something for me? I want someone to get rid … | – | tests 0 11 12 13; sets 12 |
| 8 | $30E4 | My late husband used to take trips here and there with … | – | tests 13 |
| 9 | $3618 | Are you going to the Tower of Light , too? I heard there … | takes Dragon Scale | tests 0 9 16 19; sets 16 17 61 64; clears 132 |
| 11 | $1620 | You should prepare for a very long journey. | – | – |
| 12 | $6C5C | Recently Roun does nothing but grieve. He's going to … | – | tests 0 58 63 78 131; sets 58 61 |
| 13 | $6694 | Oh, it's you... Want to buy some Jade ? | sells jades (`[F6:29]`) | tests 4 14; sets 4 5 |
| 14 | $2ECC | I left Ranel in a bad situation... Even now... | – | tests 2 59 131; sets 63 64; clears 59 |
| 16 | $3418 | I don't think there are many Dragon Scales left. How … | – | tests 16 56 57 |
| 17 | $6A58 | The X-Ray Glasses that Ranel invented will let you see … | – | tests 63 64 131; clears 59 |
| 18 | $5CD4 $5CD0 | Welcome. Something to drink? | – | tests 0 18 55 56 57; sets 56 120; clears 55 |
| 19 | $64D4 | Hey! It's been a long time! What? You're looking for … | – | tests 2 14 58 62 78 131; sets 59 62 |
| 26 | $4E90 | Kashian: You are very rude! | – | tests 20 |
| 28 | $3848 | It's been a long time, . You're going to meet the Dragon … | gives Sapphire | tests 67 79 121; sets 79 121 |
| 29 | $168C | Marlon the Blacksmith hasn't been working because there … | – | tests 16 54; sets 48 |
| 30 | $1658 | The Antidote Herb counteracts poison. The Cape Herb … | – | tests 19 33 285 |
| 32 | $6E54 | Ever since Roun lost his job he's been going into that … | – | tests 51 63 131 |
| 33 | $6C64 | It's because of Roun that a small town like this has … | – | tests 78 79 131 |
| 36 | $5EDC | What? What do you want? Just leave me alone! I want to … | – | tests 61 |
| 37 | $64DC | That guy over there is called Roun . He recently lost … | – | tests 14 24 58 131 |
| 41 | $60E0 | Rein: If you find Dragon Scales you could make a lot of … | – | – |
| 42 | $64DC | Barness: I am Barness . Originally I worked for the … | – | – |
| 43 | $5EDC | Ferris: The handbills on the wall change all the time, … | – | – |
| 44 | $62D8 | Kashian: I'm out of money. Let's go earn more money. I … | – | – |
| 45 | $60D8 | Kashian: Oh, . Did you find lots of Scales ? I found 8, … | – | tests 132 |
| 46 | $1A4C | Barness: People say that the Dragon s are extinct, but I … | – | tests 132 |
| 47 | $1818 | Ferris: I'm selling a Magic Medallion I found at the … | – | tests 132 |
| 53 | $2ED0 | In my day there were enough Dragon s to fill the sky, … | – | tests 0 11 14 25 59 285; sets 25 31 32 112; clears 33 36 37 40 41 42 |
| 54 | $60D8 | Kashian: I found lots of strange things at the Ruins . I … | – | tests 31 |
| 55 | $48D4 | Ferris: You defeated the strange ghosts in the Ruins ? … | – | tests 31 |
| 56 | $6A50 | Barness: It's said that long ago a Dragon lived atop the … | – | tests 20 22 |
| 57 | $164C | Are you still using a Sword ? A real warrior would use … | – | tests 20 24 68 |
| 58 | $7054 | My father is a Blacksmith. He makes great weapons using … | – | tests 48 51; sets 51 52 |
| 59 | $3290 | What a waste of time! Making beds. Cleaning windows. … | – | tests 51 |
| 120 | $5EC0 | – | – | tests 52 |
| 121 | $5CD0 | – | – | tests 53 |
| 122 | $1888 | Old man Barn says he won't sell weapons to us. Even … | – | tests 54 |
| 124 | $3A18 | Vince and I have an appointment at the weapons shop. But … | – | tests 52; sets 53; clears 52 |
| 125 | $1A88 | My father's digging a tunnel under our house. When he … | – | tests 54; sets 55; clears 54 |
| 128 | $3428 | My husband has been acting very strange lately. Always … | – | tests 11 51 53 55 56 57; sets 54; clears 53 |
| 129 | $44D4 | Are you looking for a job? If you don't have enough … | – | tests 11 49 |
| 130 | $46D8 | Ranel 's place is the second story house behind the hotel. | – | tests 11 |
| 137 | $3A18 | I wonder if I can become a warrior? | – | tests 57 |
| 138 | $3290 | Thank you. Take me with you this time! | – | tests 57 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $5AE0 | Warriors Sorcerers Wanted! The northern highway in Arcs … | – | tests 12 13 14 19 24 |

### arcs_interiors_b

Objects: Mouse2 10.

| Chest | Content | Cell |
|---|---|---|
| 34 | Scrap of Paper (item) | $14D0 |
| 35 | Buckler (shield) | $18C8 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $5AE0 | Warriors Sorcerers Wanted! The northern highway in Arcs … | – | tests 12 13 14 19 24 |

## Fields between the places

### house_field

Objects: Hunchback 20, BlueBat 3.

### house_interior

Objects: Hunchback 3.

| Chest | Content | Cell |
|---|---|---|
| 36 | Heart (item) | $2420 |
| 37 | Crimson Jade (jade) | $2814 |

### field_2

Objects: PigDrummer 18, Scorpion 12.

| Chest | Content | Cell |
|---|---|---|
| 40 | Gold Bullion (item) | $3424 |
| 41 | Antidote Herb (item) | $0E7C |
| 42 | Iron Helmet (helmet) | $2A9C |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 135 | $2C9C | Waaaah! It was scary. | – | tests 56; sets 57; clears 56 120 |
| 136 | $2A98 | I'm saved! There were so many Monster s that I couldn't … | – | tests 56; sets 57; clears 56 120 |

### field_3

Objects: Type1F 19, Woodnor 2.

### desert

Objects: SandWorm 30, Scorpion 10, Tornado 10.

### field_5

Objects: Harpy 22, Woodnor3 21.

## Tower of Light

### tower_1

Objects: Skull 18, Skeleton 18.

| Chest | Content | Cell |
|---|---|---|
| 1 | Foundation Jade (jade) | $1050 |
| 2 | Warp Gate (item) | $0C68 |
| 3 | Heart (item) | $0C70 |
| 4 | Mushroom (item) | $3228 |
| 5 | Magic Wallet (item) | $3230 |
| 6 | Source of Power (item) | $24A4 |
| 8 | Cheese (item) | $2AB4 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 27 | $6678 | Kashian: You've come looking for Dragon Scales ? Do you … | – | tests 0 66 501; sets 66 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $6680 | The Dragon guarding the Tower of Light brings doom to … | – | – |
| $1498 | Be careful of the goblin that controls Lightning. His … | – | – |
| $0C50 | Tame the fairy inside the Jade . It will become a … | – | – |

### tower_2

Objects: Eye 10, Skeleton 9, Hunchback 5, Woodnor 5, Mouse 5, Type01 3, StoneStatue 1.

| Chest | Content | Cell |
|---|---|---|
| 9 | Drop of Protect (item) | $2034 |
| 10 | Magic Shot (magic) | $1674 |
| 12 | 3rd Floor Key (key) | $403C |
| 13 | Heart (item) | $48DC |
| 14 | Reviving Mirror (accessory) | $48E4 |
| 15 | Key to the Seal (key) | $4098 |
| 16 | Long Bow (weapon) | $40A8 |
| 17 | Apple (item) | $38D4 |
| 18 | Warp Gate (item) | $4888 |
| 19 | Chain Mail (armor) | $0C78 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 22 | $1ABC | Ferris: Oh, I'm trying to make a map of this floor. … | – | tests 126; sets 126 |
| 38 | $1670 | Ferris: Waaah! A mouse! A mouse! A mouse! A mouse! A … | – | tests 2 6 15 127; sets 15 127 |
| 39 | $62C8 | Barness: Take a break... The monsters here are … | – | tests 128 |
| 159 | $4658 | Kashian: I got the X-Ray Glasses from Roun . I had a … | gives X-Ray Glasses | tests 67 103 159; sets 103 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $10BC | Figure out the riddle of the door. The puzzle is in the … | – | – |
| $1E9C | If you leave the room you can start the puzzle over from … | – | – |
| $60C0 | Beware of the floor! Notice the places that are different. | – | – |
| $2A74 | Only the cautious and clever should proceed. | – | – |
| $3E38 | Look around you often. Roads are sometimes found in … | – | – |
| $525C | Steel balls don't stop until they hit a wall. Use this … | – | – |
| $5E44 | Don't attack the stone statue. | – | – |
| $54DC | Heal your wounds at the Spring of Life. | – | – |

### tower_3

Objects: Woodnor 6, Hunchback 5, FireBall 2, ArmoredGiant 1, Skeleton 1.

| Chest | Content | Cell |
|---|---|---|
| 22 | Iron Sword (weapon) | $2E64 |
| 23 | 4th Floor Key (key) | $16D4 |
| 24 | Magic Missile (magic) | $28D0 |
| 25 | Heart (item) | $4ECC |
| 26 | Crossroads Key (key) | $3C98 |
| 27 | Round Shield (shield) | $2E60 |
| 28 | Source of Power (item) | $0CA4 |
| 29 | Detour Key (key) | $4874 |
| 129 | Source of Power (item) | $5084 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 20 | $44AC | Rein: Hey, ! How are you? Me? Thanks to the X-Ray … | – | tests 96 97; sets 18 97 100 |
| 21 | $4060 | Rein: Wow! The same room again... I can't believe I lost … | – | tests 18 96 97; sets 97 100 |
| 115 | $3CE0 | Barness: Oh, . I have a problem. There are no rocks or … | – | tests 96 98 99; sets 96 128 |
| 116 | $3AE4 | Rein: ! Come quickly, look at this! | – | tests 101 223 |
| 117 | $3ADC | Barness: What happened? | – | tests 101 223; clears 98 100 101 |
| 119 | $5080 | Come in. Do you need armor? | sells armor (`[F6:1A]`) | tests 11 49; sets 84; clears 3 130 |
| 160 | $6468 | Ferris: This door won't open. I wonder if someone forgot … | – | tests 160 223; sets 126 127; clears 98 100 101 223 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $0A58 | Beware of the red steel balls. It's impossible to … | – | – |
| $3A80 | Magic is the key to this room! | – | – |
| $4CC8 | There are 6 plates to open 2 doors. After you push the 2 … | – | – |
| $3E78 | Be patient and advance. There is a phantom floor ahead. | – | – |

### tower_3_b

Objects: Skeleton 4, Woodnor 2.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $0A58 | Beware of the red steel balls. It's impossible to … | – | – |
| $3A80 | Magic is the key to this room! | – | – |
| $4CC8 | There are 6 plates to open 2 doors. After you push the 2 … | – | – |
| $3E78 | Be patient and advance. There is a phantom floor ahead. | – | – |

### tower_4

Objects: Skeleton 14, Woodnor 6, Type01 1, BossTowerOfLight 1.

| Chest | Content | Cell |
|---|---|---|
| 30 | Heart (item) | $5A64 |
| 31 | Sky Room Key (key) | $4AE4 |
| 32 | Reviving Mirror (accessory) | $3448 |
| 33 | Warp Gate (item) | $1E74 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 23 | $1880 | Kashian: This looks like the top floor. What? Me? … | – | tests 11 |
| 24 | $2488 | Rein: Anyway, this Scale doesn't look very old... I … | – | tests 133 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1A30 | He who finds the Detour will find riches. | – | – |
| $0A64 | He who can endure will truly be called a Warrior. You … | – | – |
| $0A9C | He who can endure will truly be called a Warrior. | – | – |
| $4484 | Sky Room He who does battle with the Master of the Tower … | – | – |
| $1C78 | When the Dragon is slain the Evil King will appear. | – | – |

### tower_boss

Objects: BossTowerOfLight 1.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1A30 | He who finds the Detour will find riches. | – | – |
| $0A64 | He who can endure will truly be called a Warrior. You … | – | – |
| $0A9C | He who can endure will truly be called a Warrior. | – | – |
| $4484 | Sky Room He who does battle with the Master of the Tower … | – | – |
| $1C78 | When the Dragon is slain the Evil King will appear. | – | – |

## Abell Ruins

### ruins_1

Objects: RoundSpinner 13, MaceSwinger 7, Tetsujin 2, DragQueen 1.

| Chest | Content | Cell |
|---|---|---|
| 44 | Drop of Protect (item) | $1E40 |
| 45 | Underground Key (key) | $1890 |
| 46 | Source of Power (item) | $18A8 |
| 47 | Dark Room Key (key) | $403C |
| 48 | Light Jade (jade) | $4660 |
| 49 | Warp Gate (item) | $5A3C |
| 50 | Cave Room Key (key) | $5C88 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 51 | $2AD8 | Kashian: Did you see what was left behind in the room? … | – | tests 21 |
| 98 | $1E58 | Barness: Oh, . We're cooking a Scorpion we found in the … | – | tests 69; sets 69 70 |
| 99 | $1E58 | Barness: Did the smell attract you? I'm making some for … | – | tests 0 70; clears 71 |
| 100 | $1E60 | Kashian: It really smells good!! | – | tests 69 |
| 101 | $1E60 | Kashian: Surprisingly good, isn't it? | – | tests 70; sets 72 |
| 102 | $205C | Rein: Oh! It's really good! | – | tests 72; sets 73 |
| 103 | $2060 | Ferris: You're right! It's good! | – | tests 73 |
| 140 | $5C50 | Barness: Maybe this building was used for experiments... … | – | tests 21 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $6890 | First look for someone to light the darkness! Otherwise … | – | – |
| $2AAC | Push the switches in order from the left. | – | – |
| $44D8 | Flying Machine Floating Transportation | – | – |
| $58A4 | Danger High Voltage | – | – |

### ruins_1_b

Objects: Tetsujin 5, BlueBat 5, LaserTurretB 4, LaserTurretA 1.

| Chest | Content | Cell |
|---|---|---|
| 43 | Heart (item) | $1250 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 61 | $4670 | Kashian: Oh, . You suprised me. Isn't this darkness strange? | – | tests 69 |
| 62 | $10EC | Rein: ? I slipped and fell on the floor above. Be … | – | tests 21 62; sets 21 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $6890 | First look for someone to light the darkness! Otherwise … | – | – |
| $2AAC | Push the switches in order from the left. | – | – |
| $44D8 | Flying Machine Floating Transportation | – | – |
| $58A4 | Danger High Voltage | – | – |

### ruins_2

Objects: RoundSpinner 9, Tetsujin 9, PigDrummer 5, MaceSwinger 3, ArmoredGiant 2, MimicChest 1.

| Chest | Content | Cell |
|---|---|---|
| 51 | Banded Mail (armor) | $163C |
| 52 | Bottomless Key (key) | $2C40 |
| 53 | Distance Key (key) | $18B0 |
| 54 | Heart (item) | $3290 |
| 55 | Warp Gate (item) | $3298 |
| 56 | Drop of Protect (item) | $32A8 |
| 57 | Warp Gate (item) | $32B0 |
| 58 | Boomerang (weapon) | $36C4 |
| 59 | Cheese (item) | $36C8 |
| 60 | Basement Key (key) | $4228 |
| 61 | Morning Star (weapon) | $484C |
| 62 | Reviving Mirror (accessory) | $5C20 |
| 63 | Warp Gate (item) | $5C28 |
| 64 | Apple (item) | $5C38 |
| 65 | Cross Helmet (helmet) | $5C40 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 139 | $1ACC | Barness: There are many strong enemies here... I'm not … | sells items (`[F6:22]`) | tests 25; sets 93 |
| 141 | $4850 | Ferris: Is this a weapon? I can't use it, it's too heavy … | – | tests 14 261 |
| 162 | $3270 | Hey! I followed you. Need some armor? | sells armor (`[F6:1C]`) | tests 102; sets 130; clears 3 84 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $4898 | 12, 52, ? Although greater in size, it's equivalent is … | – | – |
| $5898 | The puzzle has three numbers. Multiplied together they … | – | – |

### ruins_2_b

Objects: PigDrummer 4.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $4898 | 12, 52, ? Although greater in size, it's equivalent is … | – | – |
| $5898 | The puzzle has three numbers. Multiplied together they … | – | – |

### ruins_3

Objects: MaceSwinger 9, RoundSpinner 8, PigDrummer 5, Tetsujin 2, BlueBat 2, Woodnor 1.

| Chest | Content | Cell |
|---|---|---|
| 70 | Heart (item) | $486C |
| 75 | Steel Sky Key (key) | $34EC |
| 76 | Invisible Key (key) | $34F0 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $3668 | The puzzle is hidden in the pillar. | – | – |
| $4658 | Steel Buster This Sword can cut steel. It is made in a … | – | – |
| $0A8C | From here on this area will be very important. … | – | – |
| $28F0 | Eyesight Experiment Lab Look before you leap! | – | – |
| $32B0 | Go 5 steps back. | – | – |

### ruins_3_b

Objects: LaserTurretB 7, MimicChest 1.

| Chest | Content | Cell |
|---|---|---|
| 67 | Silver Bullion (item) | $4E34 |
| 68 | Meat (item) | $4E3C |
| 69 | Steel Buster (weapon) | $4850 |
| 71 | Bone Mail (armor) | $0CB8 |
| 72 | Warp Gate (item) | $0CC0 |
| 73 | Gold Bullion (item) | $1AB4 |
| 74 | Silver Bullion (item) | $1AC4 |
| 133 | Oblivion Key (key) | $2A80 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 142 | $2C70 | Rein: This disappearing floor scares me to death... When … | – | tests 14; sets 129 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $3668 | The puzzle is hidden in the pillar. | – | – |
| $4658 | Steel Buster This Sword can cut steel. It is made in a … | – | – |
| $0A8C | From here on this area will be very important. … | – | – |
| $28F0 | Eyesight Experiment Lab Look before you leap! | – | – |
| $32B0 | Go 5 steps back. | – | – |

### ruins_3_c

Objects: DragQueen 1.

| Chest | Content | Cell |
|---|---|---|
| 66 | Flyer's Key (key) | $2624 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $3668 | The puzzle is hidden in the pillar. | – | – |
| $4658 | Steel Buster This Sword can cut steel. It is made in a … | – | – |
| $0A8C | From here on this area will be very important. … | – | – |
| $28F0 | Eyesight Experiment Lab Look before you leap! | – | – |
| $32B0 | Go 5 steps back. | – | – |

### ruins_4

Objects: FireBall 7, DragQueen 4, RoundSpinner 4, Type01 4, BlueBat 4, Woodnor 3, Tetsujin 3, LaserTurretB 2, MaceSwinger 2, MimicChest 1.

| Chest | Content | Cell |
|---|---|---|
| 77 | Office Key (key) | $0C28 |
| 78 | Drop of Protect (item) | $0C2C |
| 79 | Gold Bullion (item) | $2E1C |
| 80 | Source of Power (item) | $2E20 |
| 81 | Iron Sword (weapon) | $2E28 |
| 82 | Ancient Coin (item) | $2E2C |
| 83 | Laboratory Key (key) | $364C |
| 84 | Reviving Mirror (accessory) | $3650 |
| 85 | Silver Plaque (item) | $2478 |
| 86 | Preparation Key (key) | $247C |
| 87 | Round Shield (shield) | $2480 |
| 88 | Warp Gate (item) | $2298 |
| 89 | Cape (armor) | $289C |
| 90 | Power Room Key (key) | $0C9C |
| 91 | Silver Bullion (item) | $1CCC |
| 92 | Ancient Coin (item) | $28B4 |
| 93 | Kite Shield (shield) | $4CD4 |
| 94 | Control Key (key) | $4CDC |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 132 | $10EC | Rein: Hello . It's good to see you. I'm quitting my … | – | tests 14 |
| 205 | $0CE4 | Come in. Look at my weapons. | sells weapons (`[F6:18]`) | sets 3 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1658 | Latest Weapon Grand Slam Control Floor The code to the … | – | – |
| $3820 | Equipment Room | – | – |
| $2C18 | Beware of the middle Treasure Chest. | – | – |
| $2284 | To get to the Equipment Room, go out of the Research … | – | – |
| $26A0 | Wear what's in the Treasure Chest. You can move at the … | – | – |
| $503C | The Jewel rests below. | – | – |
| $446C | Go west from here to the Equipment Room. | – | – |

### ruins_boss

Objects: BossAbellRuins 1.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1658 | Latest Weapon Grand Slam Control Floor The code to the … | – | – |
| $3820 | Equipment Room | – | – |
| $2C18 | Beware of the middle Treasure Chest. | – | – |
| $2284 | To get to the Equipment Room, go out of the Research … | – | – |
| $26A0 | Wear what's in the Treasure Chest. You can move at the … | – | – |
| $503C | The Jewel rests below. | – | – |
| $446C | Go west from here to the Equipment Room. | – | – |

## Toronto

### toronto

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 76 | $2C44 | This is the town of Toronto . What? You came from Arcs , … | – | tests 81 90 |
| 77 | $3E40 | I heard that there was an Arena in this town. I came to … | – | tests 36 81 |
| 78 | $388C | Hey! It's dangerous outside. This village is always … | – | tests 90 |
| 168 | $4868 | This is Vanessa's house, she was kidnapped by goblins. … | – | tests 24 81 |
| 169 | $3868 | Recently that goblin Ramus attacked the town with a … | – | tests 24 81 90 |

### toronto_interiors

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 15 | $0E24 | Welcome to Toronto . This is your first visit, isn't it? | inn (Toronto) | tests 28; sets 27 28 |
| 48 | $281C | Kashian: Hello . It's good to see you. There are lots of … | – | tests 113 |
| 60 | $1218 | Welcome. Your room is upstairs. | – | tests 24 81 |
| 63 | $0C9C | Oh, ? It's been a while! It's me, Meister . I decided to … | sells jades (`[F6:2A]`) | tests 4 29; sets 4 5 29 |
| 64 | $105C | Are you ? Thanks to you there aren't as many Monster s … | – | tests 24 81 |
| 65 | $28E0 | There are many Dragon legends around here. People who … | – | tests 81 |
| 66 | $26F0 | Stop it! Talk about Dragon s somewhere else! I'm busy … | – | tests 81 |
| 67 | $3C78 | Did you go to the Library ? They'll pay a lot of money … | – | tests 81 |
| 68 | $3EA0 | We've lived in Toronto since your father's time. The … | – | tests 81 |
| 69 | $40A8 | Come in. Are you a friend of my father's? | – | tests 81 |
| 70 | $3EC0 | Oh! You're the one who defeated the ghosts at the Abell … | – | tests 81 |
| 89 | $6A74 | Uhhh... What... What is it? I'm repairing the wall. A … | – | tests 81 |
| 90 | $545C | We are newlyweds. We are happy now... Please leave us … | – | – |
| 91 | $5458 | Please leave us alone... | – | – |
| 92 | $5E28 | The room next door is so noisy I can't sleep! I'm going … | – | tests 24 81 |
| 94 | $0EE8 | Ferris: The Ice Castle was originally a place for … | – | tests 75 |
| 95 | $0EDC | Barness: We're going when we've finished our … | – | tests 75 |
| 96 | $10D8 | – | – | tests 75 |
| 106 | $0CE4 | Rein: | – | tests 77 |
| 107 | $0CDC | Barness: I'll check every likely place... | – | tests 77 |
| 108 | $0EE8 | Kashian: | – | tests 77 |
| 109 | $0EDC | Ferris: It's been 10 years since the Sapphire was … | – | tests 77 |
| 110 | $0EE0 | Rein: ......! ? | – | tests 0 82 110 111 112 113; sets 68 106; clears 82 91 |
| 111 | $0EDC | Barness: But somehow the Demon King's power has gotten … | – | tests 0 82 110 111 112 113 |
| 112 | $10D8 | Kashian: Right? Right? You saw the Dragon ? | – | tests 0 82 110 111 112 113 |
| 113 | $0EE8 | Ferris: But isn't this our chance? | – | tests 0 82 110 111 112 113 |
| 163 | $5274 | Oh, travellers? Take a look at the books on the shelf. … | – | tests 81 |
| 164 | $5674 | Oh, I'm so busy! | – | – |
| 165 | $3E5C | There's a desert to the east of this village called the … | – | tests 24 |
| 170 | $54E4 | I was just telling the children about the Ice Castle . … | – | tests 24 81 |
| 171 | $56E0 | The old woman's story is very interesting... | – | tests 24 81 |
| 172 | $58F0 | Where's my father? He hasn't come back. What could he be … | – | tests 24 81 |
| 173 | $54EC | My father is a Tool Shop owner. But he's not doing much … | – | tests 81 |
| 174 | $54A0 | I am Bellwood , Professor of Sorcery. I analyze sorcery … | – | tests 81 |
| 175 | $56C8 | My husband was kidnapped by the Monster s... Please … | – | tests 24 81 |
| 183 | $286C | The goblin who attacked the town has covered the road to … | – | tests 24 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $22AC | Assistant Wanted Strong man or woman. Able to work … | – | – |
| $261C | Missing Person Kashian Female, 16 years old. Hair Brown. … | – | – |
| $285C | 101 | – | – |
| $2874 | Pantry | – | – |
| $2270 | Non-burnable Trash Friday | – | – |
| $28A0 | 201 Tenants wanted | – | – |
| $28B4 | 202 Smichya | – | – |
| $28C0 | 203 | – | – |
| $441C | 101 Bellwood | – | – |
| $4424 | 102 | – | – |
| $4438 | – | – | – |
| $5C1C | 201 Zaemochoff | – | – |
| $5C24 | 202 Hirakoff | – | tests 81 |
| $5C2C | 203 | – | – |
| $5C34 | 205 | – | – |
| $5C3C | 206 Sorcery Science Research Lab | – | – |
| $5078 | Latest Scientific Magic: Phaser Use of the Phaser , … | – | – |
| $22B0 | Vacancy Living room, one bedroom. Furnished. 30 G per … | – | – |

### weapon_shop

| Chest | Content | Cell |
|---|---|---|
| 38 | Duplicate Key (key) | $1098 |
| 39 | Duplicate Key (key) | $129C |
| 134 | Heart (item) | $528C |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 49 | $281C | Rein: Well? Is Vanessa safe? What! I don't believe it! … | – | tests 0 49 113 180 181; sets 74 113; clears 31 32 |
| 50 | $4244 | Barness: A lot of people in the village believe that the … | – | tests 32; clears 31 |
| 71 | $0E20 | Oh... The Silver Plaque ? You've brought some strange … | – | tests 24 33 |
| 74 | $0E64 | Oh, it's you. You went to the Ancient Ruins ? The Silver … | – | tests 33 41 238 239; sets 109 |
| 75 | $0E50 | The old guy from the Library is a character. He went to … | – | – |
| 82 | $508C | What do you want? I am the owner of this place. Arena ? … | takes key $3F | tests 0 24 76 239; sets 41 76 |
| 83 | $3C80 | What a good looking guy? | – | tests 81 |
| 84 | $461C | This is not for kids, go home! | – | tests 40 50 84; sets 50 |
| 85 | $4620 | You can't drink this! Make do with milk! | – | tests 50 |
| 86 | $3E28 | Do you know about the Arena ? The Arena is under this … | – | tests 41 |
| 87 | $2494 | What? What do you want? Eh? Is that the Silver Plaque … | takes Silver Plaque, gives Life Jade | tests 0 33 42 50; sets 33 40 42 |
| 88 | $28D0 | Oh, . Would you like some tea? What? The Silver Plaque ? … | – | tests 23 78 79 81; sets 78 |
| 150 | $0EC8 | You look like a strong warrior... | – | tests 83 |
| 151 | $0ED8 | Oh, a cute kid has come in. Right now I'm making a … | – | tests 0 83 150 151 152; sets 83 |
| 152 | $10DC | Black cat's whiskers, lizard's tail... I'll have to go … | – | tests 83 |
| 154 | $0ED8 | When we get young this shop will be busy! | – | tests 83 |
| 155 | $10DC | Gecko Gecko Charred gecko. Snail shell... | – | tests 83 |
| 156 | $0EC8 | Yes! I've become young... My back pain is gone! | – | tests 83 |
| 166 | $463C | Stonemason , the weapons dealer, used to be a locksmith. … | – | tests 81 |
| 167 | $483C | There is a desert to the east of this village called the … | – | tests 0 24 81 |
| 179 | $4E64 | The Arena has been closed for a long time. The warriors … | – | tests 81 |
| 180 | $261C | He is my daughter's fiance. He's not a bad guy, but he's … | – | tests 90 |
| 181 | $2620 | I hear my daughter has been kidnapped by a group of … | – | tests 90 |
| 182 | $264C | , thank you for all you've done. Please attend my … | – | tests 90 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $22D0 | Arcs , Toronto Geography and Literature- | – | – |
| $2AC4 | Science and Sorcery- | – | – |
| $32C4 | Ancient Literature- Treat them with care, they are very old! | – | – |
| $22B0 | Commerce in Ancient Arcs - In those days Arcs was a … | – | – |
| $22B4 | The Decline of Ancient Arcs - No one knows how Ancient … | – | – |
| $22B8 | The Abell Ruins- Because there are many vicious Monster … | – | – |
| $22BC | Ancient Arcs - The area called Arcs included Toronto and … | – | – |
| $22C0 | Tribes appearing near Toronto , outside of civilization- … | – | – |
| $22C4 | Dangerous Creatures Near Toronto - These so-called … | – | – |
| $22C8 | Climate Near Toronto - Among the neighboring countries, … | – | – |
| $22CC | The Geography of Toronto - There is a narrow highway … | – | – |
| $2AB0 | ...................!!! When I took the book off the … | poisons | tests 107; sets 107 |
| $2AB4 | Scientific Magic - The latest Magic is a blend of … | – | – |
| $2AB8 | The Ecology of Ouk - An unusually ferocious tribe. They … | – | – |
| $2ABC | Fairy Balls They draw small amounts of Energy from … | – | – |
| $2AC0 | Jade Fairies Originally fairies are from the spirit … | – | – |
| $32B0 | ...................!!! When I took the book off the … | poisons | tests 108; sets 108 |
| $32B4 | ---- Ancient Myth -------- --- Manuscript 3 --------- … | – | – |
| $32B8 | ---- Ancient Myth -------- --- Manuscript 2 --------- … | – | – |
| $32BC | ---- Ancient Myth -------- --- Manuscript 1 --------- … | – | – |
| $32C0 | -- Ice Castle concerning - -------------------------- -- … | – | – |

### arena

Objects: ArmoredGiant 1.

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 72 | $1218 | This is the Arena , where rough people fight to the … | scene change | tests 0 |
| 73 | $0C8C | Hmmm... That guy and this guy fight... then... Wait, I'm … | – | tests 37 |
| 79 | $1E3C | Oh no! I lost! My money is gone! What should I do... … | – | tests 38 |
| 80 | $201C | Hey! You can't come behind the counter! | – | tests 36 37 38 76; sets 36 |
| 81 | $10A4 $10A8 $10AC | Get out! This is the warrior's waiting room. | – | tests 36 |
| 93 | $1C20 | Ferris: I've been looking for you. , Barness says he … | – | tests 74 93; sets 75 91; clears 74 |
| 157 | $0EC8 | You can't use Magic or items when fighting in the Arena. … | – | – |
| 176 | $1C1C | Having a good time? Whenever you come here it's really … | – | tests 24; sets 76 |
| 177 | $1630 | I'm a fan of Dk.Hirai . Do you have a favorite? It's a … | – | – |
| 178 | $1244 | Are the warriors fighting in the Arena all rich? | – | – |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $0A90 | Yesterday's Results Deaths 0 Mortally wounded 0 Critical … | – | tests 37 |
| $0AC4 | The waiting room is beautiful! Behave yourself, and … | – | – |
| $0AC8 | Today's Ranking 1. Blue Dragon 2. King Bull 3. Iron Bear … | – | tests 37 |

## Ice Castle

### castle_1

Objects: Type1F 2, GiantSkeleton 2.

| Chest | Content | Cell |
|---|---|---|
| 95 | Western Sky Key (key) | $1C80 |
| 101 | Heart (item) | $46E0 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 145 | $1E84 | Rein: Attacking this castle is harder than I thought. Be … | – | tests 86; clears 86 |
| 146 | $10B0 | Ferris: Be careful, . There are many traps from here on in. | – | tests 87; sets 88; clears 87 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $0A30 | You'd better go slowly on the icy floor. | – | – |
| $302C | Check the condition of the ice in this room by pushing … | – | – |
| $3E24 | Heh! Heh! Heh! See where the Sword Trap comes out... … | – | – |
| $523C | Don't push the green steel ball in small places. If the … | – | – |
| $5E5C | WARNING! When a red steel ball is on ice it will hit you … | – | – |
| $647C | There is ice you can push, and ice you can't push. Among … | – | – |
| $1A7C | The Sword Trap probably surprised you. Heh! Heh! | – | – |
| $0E8C | If you drink from the Well of Poison it will be the end … | – | – |
| $0E9C | In this castle you can't even drink the spring water... | – | – |
| $30D8 | Use the Warp Gate and go! | – | – |

### castle_1_b

| Chest | Content | Cell |
|---|---|---|
| 98 | Drop of Protect (item) | $4464 |
| 99 | Crystal Piece (item) | $4468 |
| 100 | Warp Gate (item) | $446C |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $0A30 | You'd better go slowly on the icy floor. | – | – |
| $302C | Check the condition of the ice in this room by pushing … | – | – |
| $3E24 | Heh! Heh! Heh! See where the Sword Trap comes out... … | – | – |
| $523C | Don't push the green steel ball in small places. If the … | – | – |
| $5E5C | WARNING! When a red steel ball is on ice it will hit you … | – | – |
| $647C | There is ice you can push, and ice you can't push. Among … | – | – |
| $1A7C | The Sword Trap probably surprised you. Heh! Heh! | – | – |
| $0E8C | If you drink from the Well of Poison it will be the end … | – | – |
| $0E9C | In this castle you can't even drink the spring water... | – | – |
| $30D8 | Use the Warp Gate and go! | – | – |

### castle_1_c

Objects: PigDrummer2 13, Type1F 5, PigDrummer3 3, GiantSkeleton 1.

| Chest | Content | Cell |
|---|---|---|
| 96 | Heart (item) | $1C68 |
| 97 | Ocean Key (key) | $2020 |
| 102 | Blackgold Helm. (helmet) | $4EB4 |
| 105 | Crystal Piece (item) | $6AD8 |
| 106 | Under Ice Key (key) | $6AE0 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 147 | $0CDC | Kashian: Oh, no! What are you doing? | – | tests 88 147 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $0A30 | You'd better go slowly on the icy floor. | – | – |
| $302C | Check the condition of the ice in this room by pushing … | – | – |
| $3E24 | Heh! Heh! Heh! See where the Sword Trap comes out... … | – | – |
| $523C | Don't push the green steel ball in small places. If the … | – | – |
| $5E5C | WARNING! When a red steel ball is on ice it will hit you … | – | – |
| $647C | There is ice you can push, and ice you can't push. Among … | – | – |
| $1A7C | The Sword Trap probably surprised you. Heh! Heh! | – | – |
| $0E8C | If you drink from the Well of Poison it will be the end … | – | – |
| $0E9C | In this castle you can't even drink the spring water... | – | – |
| $30D8 | Use the Warp Gate and go! | – | – |

### castle_2

Objects: MaceSwinger 5, Type54 2, ArmoredGiant 1.

| Chest | Content | Cell |
|---|---|---|
| 107 | Reviving Mirror (accessory) | $10E4 |
| 108 | Kite Shield (shield) | $6818 |
| 109 | Waterfall Key (key) | $6820 |
| 110 | Source of Power (item) | $6448 |
| 111 | Spike Boots (accessory) | $664C |
| 112 | Reviving Mirror (accessory) | $645C |
| 113 | Power Capsule (item) | $42B8 |
| 114 | Flood Gate Key (key) | $44C0 |
| 115 | Heavy Mall (weapon) | $50CC |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 148 | $0EB4 | Barness: It's cold here. I hate that more than anything. … | sells items (`[F6:21]`) | tests 24 92; sets 92 93; clears 129 |
| 149 | $365C | Rein: If you wear shoes with Spikes you can walk on the … | – | tests 88 311; sets 89; clears 88 |
| 158 | $52C4 | Kashian: Oh, I'm saved! I fell through a crack in the … | – | tests 94; sets 94 |
| 184 | $149C | Rein: ! The kidnapped people are being held hostage! | – | tests 114; sets 114 |
| 185 | $1A90 | Whew! That was cold. | – | tests 535 |
| 186 | $1894 | Thank you. I'm indebted to you. | – | tests 535 |
| 187 | $1A9C | I thought that Monster would bite me, but suprisingly, … | – | tests 535 |
| 192 | $4AD4 | Rein: Vanessa ?! Hey, Vanessa ! | gives Stop | tests 0 90 192 193; sets 90 114 115 116; clears 86 88 |
| 193 | $48D4 | Uhhnn... | gives Stop | tests 0 90 192 193; sets 90 114 115 116; clears 86 88 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1650 | Follow the flow of water and drop down! But something … | – | – |
| $1E50 | Flood Gate Room The key to this room is on the Control Pad. | – | – |
| $643C | Secret Cave Room | – | – |
| $5E5C | A poisonous fog came out of the Plaque! | poisons | – |
| $2E80 | There's only one way out of this room. | – | – |
| $369C | A poisonous fog came out of the Plaque! | poisons | – |
| $44CC | The Key to the Flood Gate Room is here. | – | – |

### castle_2_b

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1650 | Follow the flow of water and drop down! But something … | – | – |
| $1E50 | Flood Gate Room The key to this room is on the Control Pad. | – | – |
| $643C | Secret Cave Room | – | – |
| $5E5C | A poisonous fog came out of the Plaque! | poisons | – |
| $2E80 | There's only one way out of this room. | – | – |
| $369C | A poisonous fog came out of the Plaque! | poisons | – |
| $44CC | The Key to the Flood Gate Room is here. | – | – |

### castle_2_c

Objects: GiantSkeleton 2.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1650 | Follow the flow of water and drop down! But something … | – | – |
| $1E50 | Flood Gate Room The key to this room is on the Control Pad. | – | – |
| $643C | Secret Cave Room | – | – |
| $5E5C | A poisonous fog came out of the Plaque! | poisons | – |
| $2E80 | There's only one way out of this room. | – | – |
| $369C | A poisonous fog came out of the Plaque! | poisons | – |
| $44CC | The Key to the Flood Gate Room is here. | – | – |

### castle_2_d

Objects: PigDrummer2 12, Type1F 3, MaceSwinger 1.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1650 | Follow the flow of water and drop down! But something … | – | – |
| $1E50 | Flood Gate Room The key to this room is on the Control Pad. | – | – |
| $643C | Secret Cave Room | – | – |
| $5E5C | A poisonous fog came out of the Plaque! | poisons | – |
| $2E80 | There's only one way out of this room. | – | – |
| $369C | A poisonous fog came out of the Plaque! | poisons | – |
| $44CC | The Key to the Flood Gate Room is here. | – | – |

### castle_3

Objects: Scorpion2 10, PigDrummer3 7, Type1F 2, ArmoredGiant 2, GiantSkeleton 2, MaceSwinger3 1.

| Chest | Content | Cell |
|---|---|---|
| 116 | 3rd Gate Key (key) | $0E20 |
| 117 | Meat (item) | $0E28 |
| 118 | 2nd Gate Key (key) | $0E84 |
| 119 | Fire Sword (weapon) | $14BC |
| 120 | Ice Key (key) | $12D4 |
| 121 | Red Wing Key (key) | $12D8 |
| 122 | 1st Gate Key (key) | $12DC |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 143 | $6040 | This is the basement of the weapon shop. Who would have … | sells weapons (`[F6:17]`) | sets 3 117 |
| 144 | $603C | Ramus is an idiot! He plays tricks on people in town. … | – | – |
| 161 | $68B0 | Ferris: Somewhere in this Castle is a sword called the … | – | tests 89; clears 89 |
| 188 | $3E90 | Rein: No!! Vanessa 's not here! | – | tests 115; sets 115 |
| 189 | $408C | Thank you. we'll go by ourselves. | – | tests 535 |
| 190 | $3C9C | Saved! But the Monster s didn't hurt anyone... | – | tests 535 |
| 191 | $52CC | Rein: Vanessa is the only one I can't find. Where could … | – | tests 116; sets 116 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1684 | This Plaque has no meaning! Heh! Heh! Heh! | – | – |
| $10BC | Fire Sword This Sword shoots flames from its tip. It … | – | – |
| $10C0 | Take this Sword and hurry to places you couldn't go before! | – | – |
| $20D8 | Ice Guard Room | – | – |
| $2C9C | This castle is protected by many closely guarded gates! … | – | – |
| $5480 | Ouk Trail of Tears | – | – |
| $5484 | Sword Trap Road | – | – |
| $50A4 | Don't worry about that Plaque. | – | – |
| $4ED0 | Try to push all of the switches. ..... Heh heh. | – | – |
| $5AB8 | Push the switch close to you on the right, then look at … | – | tests 44 46 47; sets 43 45 47 |
| $5AE0 | I told you to read the left-hand Plaque first! | – | tests 43 45 47; sets 44 46 |
| $66C4 | Go around in a circle clockwise. | – | – |

### castle_3_b

Objects: PigDrummer2 8, Type01 4, StoneStatue 1.

| Chest | Content | Cell |
|---|---|---|
| 123 | Plate Armor (armor) | $5498 |
| 124 | Battle Shield (shield) | $54A0 |
| 125 | Water-Air Key (key) | $54A8 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1684 | This Plaque has no meaning! Heh! Heh! Heh! | – | – |
| $10BC | Fire Sword This Sword shoots flames from its tip. It … | – | – |
| $10C0 | Take this Sword and hurry to places you couldn't go before! | – | – |
| $20D8 | Ice Guard Room | – | – |
| $2C9C | This castle is protected by many closely guarded gates! … | – | – |
| $5480 | Ouk Trail of Tears | – | – |
| $5484 | Sword Trap Road | – | – |
| $50A4 | Don't worry about that Plaque. | – | – |
| $4ED0 | Try to push all of the switches. ..... Heh heh. | – | – |
| $5AB8 | Push the switch close to you on the right, then look at … | – | tests 44 46 47; sets 43 45 47 |
| $5AE0 | I told you to read the left-hand Plaque first! | – | tests 43 45 47; sets 44 46 |
| $66C4 | Go around in a circle clockwise. | – | – |

### castle_3_c

Objects: Scorpion2 2, Type54 2.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $1684 | This Plaque has no meaning! Heh! Heh! Heh! | – | – |
| $10BC | Fire Sword This Sword shoots flames from its tip. It … | – | – |
| $10C0 | Take this Sword and hurry to places you couldn't go before! | – | – |
| $20D8 | Ice Guard Room | – | – |
| $2C9C | This castle is protected by many closely guarded gates! … | – | – |
| $5480 | Ouk Trail of Tears | – | – |
| $5484 | Sword Trap Road | – | – |
| $50A4 | Don't worry about that Plaque. | – | – |
| $4ED0 | Try to push all of the switches. ..... Heh heh. | – | – |
| $5AB8 | Push the switch close to you on the right, then look at … | – | tests 44 46 47; sets 43 45 47 |
| $5AE0 | I told you to read the left-hand Plaque first! | – | tests 43 45 47; sets 44 46 |
| $66C4 | Go around in a circle clockwise. | – | – |

### castle_4

Objects: PigDrummer3 4, MaceSwinger3 3, GiantSkeleton 1, Type54 1.

| Chest | Content | Cell |
|---|---|---|
| 126 | Warp Gate (item) | $1230 |
| 127 | Wave Key (key) | $1238 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $12CC | You're an eyesore! I'll get you! A poisonous fog came … | poisons | – |

### castle_4_b

| Chest | Content | Cell |
|---|---|---|
| 130 | Warrior's Helm. (helmet) | $1E44 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $12CC | You're an eyesore! I'll get you! A poisonous fog came … | poisons | – |

### castle_5

Objects: PigDrummer3 5, MaceSwinger3 4, Scorpion2 3.

| Chest | Content | Cell |
|---|---|---|
| 128 | Drink (item) | $3E84 |

### castle_6

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 104 | $2874 | Ferris ! | scene change | tests 0 104 105 118 |

### castle_boss

Objects: BossIceCastle 1.

## Droog Volcano

### droog_1

Objects: StoneHead 5, Scorpion2 3.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $4E88 | The silent stones disappear as time passes. There is no … | – | – |
| $5828 | The silent stones. This stone has a will that opens a … | – | – |

### droog_1_b

Objects: Skeleton2 3, Scorpion2 2, Type01 2, BombSkull 1.

| Chest | Content | Cell |
|---|---|---|
| 143 | Lightning Bow (weapon) | $4A78 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $4E88 | The silent stones disappear as time passes. There is no … | – | – |
| $5828 | The silent stones. This stone has a will that opens a … | – | – |

### droog_2

Objects: StoneHead 7, Scorpion2 2.

| Chest | Content | Cell |
|---|---|---|
| 140 | Land Dragon Key (key) | $1620 |
| 141 | Rock Breaker (weapon) | $1EC0 |
| 142 | Sky Dragon Key (key) | $4EA8 |

### droog_2_b

Objects: Skeleton2 5, Type01 4, Scorpion2 1.

### droog_3

Objects: StoneHead 9, BombSkull 8.

| Chest | Content | Cell |
|---|---|---|
| 145 | Dead Dragon Key (key) | $3CE8 |

### droog_3_b

| Chest | Content | Cell |
|---|---|---|
| 144 | Sea Dragon Key (key) | $4658 |

### droog_4

| Chest | Content | Cell |
|---|---|---|
| 146 | Cheese (item) | $34A0 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $2E58 | A True Warrior. Carry on the will of the Dragon and … | – | – |
| $567C | A True Warrior. Carry on the will of the Dragon and help … | – | – |

### dragon

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $2E58 | A True Warrior. Carry on the will of the Dragon and … | – | – |
| $567C | A True Warrior. Carry on the will of the Dragon and help … | – | – |

## Worm tunnel

### worm

Objects: GiantBeetle 20, Scorpion2 9.

## Platinum Shrine

### platinum_1

Objects: MaceSwinger2 6, Hunchback2 5, Woodnor2 3.

| Chest | Content | Cell |
|---|---|---|
| 147 | Fountain Key (key) | $3230 |
| 148 | Destruction Key (key) | $1450 |
| 149 | Silence Key (key) | $2094 |
| 150 | Castle Key (key) | $3ABC |
| 151 | Reviving Mirror (accessory) | $3AE4 |
| 152 | Platinum Helmet (helmet) | $468C |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 194 | $366C | Ferris: Every 200 years a new Fairy Queen is chosen. … | – | tests 125; sets 125 |
| 195 | $42D0 | Ferris: That black floor is kind of creepy... Nothing in … | – | tests 124; sets 124 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $06A8 | Powerless human... Where you're surrounded by my Dark … | – | – |
| $68DC | The Dark Zone is ahead. It belongs to the Dark World. It … | – | – |
| $58A0 | The Sun of Life will sink into the western sea forever. … | – | – |
| $38D0 | Entropy will destroy all of the Dark Power. | – | – |

### platinum_1_b

Objects: GhostWarrior 8.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $06A8 | Powerless human... Where you're surrounded by my Dark … | – | – |
| $68DC | The Dark Zone is ahead. It belongs to the Dark World. It … | – | – |
| $58A0 | The Sun of Life will sink into the western sea forever. … | – | – |
| $38D0 | Entropy will destroy all of the Dark Power. | – | – |

### platinum_2

Objects: MagnetSphere 6, GhostWarrior 6, Woodnor2 3, MaceSwinger2 2, Hunchback2 1.

| Chest | Content | Cell |
|---|---|---|
| 154 | Endless Key (key) | $1870 |
| 155 | Afterworld Key (key) | $4C1C |
| 156 | Reviving Mirror (accessory) | $4074 |
| 157 | Spirit Key (key) | $0850 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 196 | $1498 | Barness: Meeting the Dragon was your fate. But time is … | – | tests 135 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $066C | Wind Shoes These shoes are not influenced by empty … | – | – |
| $2A64 | From the Platinum shrine the Dark World will spread some … | – | – |

### platinum_3

Objects: MagnetSphere 5, GhostWarrior 5, MaceSwinger2 2, Woodnor2 1.

| Chest | Content | Cell |
|---|---|---|
| 158 | Night Key (key) | $0844 |
| 159 | Royal Armor (armor) | $16A4 |
| 160 | Drink (item) | $32D8 |
| 161 | Entropy Key (key) | $32E0 |
| 162 | Platinum Sword (weapon) | $2A18 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 197 | $1ACC | Rein: I can't believe I was defeated... But when this … | – | tests 85 |

### platinum_3_b

Objects: MagnetSphere 4.

### platinum_4

Objects: Type5DFallingObject 23, Type5ATileChange 13, GhostWarrior 12, Type01 6, MagnetSphere 5, BlueBat 2.

| Chest | Content | Cell |
|---|---|---|
| 163 | Source of Power (item) | $2E24 |
| 164 | Heart (item) | $2A68 |
| 165 | Platinum Key (key) | $2A8C |
| 166 | Great Ax (weapon) | $4268 |
| 167 | Drop of Protect (item) | $6418 |

| Person | Cell | Begins with | Does | Flags |
|---|---|---|---|---|
| 198 | $26A0 | Barness: Cough! Cough! ....I should have known … | gives Phaser | tests 85 198 199; sets 85 118 135 |
| 199 | $24A0 | Kashian: ! Barness has been injured. | – | tests 85; sets 118 135 |

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $18DC | The Dark Water will melt everything, and bring … | – | – |
| $5074 | Door to the Afterworld: Dark Territory, even time dies … | – | – |
| $2878 | Entropy The end.... The Domain without time or space, … | – | – |

### platinum_boss

Objects: BossPlatinumShrine 1.

| Text at cell | Begins with | Does | Flags |
|---|---|---|---|
| $18DC | The Dark Water will melt everything, and bring … | – | – |
| $5074 | Door to the Afterworld: Dark Territory, even time dies … | – | – |
| $2878 | Entropy The end.... The Domain without time or space, … | – | – |
