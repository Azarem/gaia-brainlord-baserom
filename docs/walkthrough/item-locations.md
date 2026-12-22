# Where each item is

Written by `scripts/analysis/place-catalog.mjs` from the ROM: chests ([places.md](places.md)) and shop lists ([shops-and-arena.md](../code/shops-and-arena.md)). The shop number is the number of the text code (`[ShopWeapons1]` = 15, [text.md](../code/text.md)) that opens the list; lists that hold only filler goods are included. Gifts from people are in the "Does" column of places.md. Enemy drops are not listed.

## Item

| Id | Name | Price | Where |
|---|---|---|---|
| `01` | Apple | 500 | chest 17 in `tower_2`; chest 64 in `ruins_2`; shop `1F`; shop `20` |
| `02` | Cheese | 1000 | chest 8 in `tower_1`; chest 59 in `ruins_2`; chest 146 in `droog_4`; shop `1F`; shop `20`; shop `21`; shop `22`; shop `23` |
| `03` | Warp Gate | 1500 | chest 2 in `tower_1`; chest 18 in `tower_2`; chest 33 in `tower_4`; chest 49 in `ruins_1`; chest 63 in `ruins_2`; chest 55 in `ruins_2`; chest 57 in `ruins_2`; chest 72 in `ruins_3_b`; chest 88 in `ruins_4`; chest 100 in `castle_1_b`; chest 126 in `castle_4`; shop `1F`; shop `20`; shop `21`; shop `22` |
| `05` | Cape Herb | 500 | shop `1F`; shop `20`; shop `21`; shop `22`; shop `23` |
| `06` | Antidote Herb | 500 | chest 41 in `field_2`; shop `1F`; shop `20`; shop `21`; shop `22` |
| `08` | Barrier Capsule | 2000 | shop `1F`; shop `20`; shop `22` |
| `09` | Power Capsule | 2000 | chest 113 in `castle_2`; shop `1F`; shop `20`; shop `22` |
| `0A` | Heart | 40000 | chest 36 in `house_interior`; chest 3 in `tower_1`; chest 13 in `tower_2`; chest 25 in `tower_3`; chest 30 in `tower_4`; chest 43 in `ruins_1_b`; chest 54 in `ruins_2`; chest 70 in `ruins_3`; chest 134 in `weapon_shop`; chest 101 in `castle_1`; chest 96 in `castle_1_c`; chest 164 in `platinum_4` |
| `0B` | Source of Power | 25000 | chest 6 in `tower_1`; chest 28 in `tower_3`; chest 129 in `tower_3`; chest 46 in `ruins_1`; chest 80 in `ruins_4`; chest 110 in `castle_2`; chest 163 in `platinum_4` |
| `0C` | Drop of Protect | 25000 | chest 9 in `tower_2`; chest 44 in `ruins_1`; chest 56 in `ruins_2`; chest 78 in `ruins_4`; chest 98 in `castle_1_b`; chest 167 in `platinum_4` |
| `0E` | Magic Wallet | 100 | chest 5 in `tower_1` |
| `0F` | Silver Bullion | 6000 | chest 74 in `ruins_3_b`; chest 67 in `ruins_3_b`; chest 91 in `ruins_4` |
| `10` | Gold Bullion | 10000 | chest 40 in `field_2`; chest 73 in `ruins_3_b`; chest 79 in `ruins_4` |
| `12` | Drink | 1100 | chest 128 in `castle_5`; chest 160 in `platinum_3` |
| `14` | Scrap of Paper | 4 | chest 34 in `arcs_interiors_b` |
| `15` | Silver Plaque | 0 | chest 85 in `ruins_4` |
| `1F` | Ancient Coin | 10000 | chest 82 in `ruins_4`; chest 92 in `ruins_4` |
| `20` | Crystal Piece | 20000 | chest 99 in `castle_1_b`; chest 105 in `castle_1_c` |
| `22` | Mushroom | 2000 | chest 4 in `tower_1`; shop `20`; shop `21`; shop `22` |
| `23` | Meat | 3000 | chest 68 in `ruins_3_b`; chest 117 in `castle_3` |

## Weapon

| Id | Name | Price | Where |
|---|---|---|---|
| `01` | Copper Sword | 3000 | shop `15` |
| `02` | Iron Sword | 12000 | chest 22 in `tower_3`; chest 81 in `ruins_4`; shop `15`; shop `17`; shop `18`; shop `19` |
| `03` | Steel Buster | 25000 | chest 69 in `ruins_3_b`; shop `15` after flag 14; shop `16`; shop `17`; shop `18` |
| `04` | Gold Sword | 40000 | shop `16`; shop `17` |
| `05` | Platinum Sword | 60000 | chest 162 in `platinum_3`; shop `19` |
| `06` | Battle Ax | 3000 | shop `15`; shop `17`; shop `18` |
| `07` | Tomahawk | 21000 | shop `15` after flag 14; shop `16`; shop `17`; shop `18` |
| `08` | Rock Breaker | 47000 | chest 141 in `droog_2` |
| `09` | Great Ax | 60000 | chest 166 in `platinum_4` |
| `0A` | Boomerang | 8000 | chest 58 in `ruins_2`; shop `15`; shop `18` |
| `0B` | Chuckler | 30000 | shop `16` |
| `0C` | Morning Star | 4000 | chest 61 in `ruins_2`; shop `15` after flag 14 |
| `0D` | Heavy Mall | 56000 | chest 115 in `castle_2` |
| `0E` | Long Bow | 11000 | chest 16 in `tower_2`; shop `17` |
| `0F` | Heavy Bow | 34000 | shop `16`; shop `17` |
| `10` | Lightning Bow | 63000 | chest 143 in `droog_1_b` |
| `12` | Fire Sword | 0 | chest 119 in `castle_3` |

## Helmet

| Id | Name | Price | Where |
|---|---|---|---|
| `01` | Leather Helmet | 5000 | shop `1A` |
| `02` | Iron Helmet | 13000 | chest 42 in `field_2`; shop `1B`; shop `1C` |
| `03` | Cross Helmet | 24000 | chest 65 in `ruins_2`; shop `1B` |
| `04` | Blackgold Helm. | 42000 | chest 102 in `castle_1_c` |
| `05` | Warrior's Helm. | 51000 | chest 130 in `castle_4_b` |
| `06` | Platinum Helmet | 55000 | chest 152 in `platinum_1` |

## Armor

| Id | Name | Price | Where |
|---|---|---|---|
| `01` | Leather Armor | 8000 | shop `1A` |
| `02` | Chain Mail | 15000 | chest 19 in `tower_2`; shop `1A`; shop `1D`; shop `1E` |
| `03` | Banded Mail | 21000 | chest 51 in `ruins_2` |
| `04` | Bone Mail | 32000 | chest 71 in `ruins_3_b`; shop `1B` |
| `05` | Plate Armor | 47000 | chest 123 in `castle_3_b`; shop `1B`; shop `1D`; shop `1E` |
| `06` | Royal Armor | 55000 | chest 159 in `platinum_3` |
| `07` | Cape | 55000 | chest 89 in `ruins_4` |

## Shield

| Id | Name | Price | Where |
|---|---|---|---|
| `01` | Buckler | 2000 | chest 35 in `arcs_interiors_b`; shop `1A`; shop `1C` |
| `02` | Round Shield | 3000 | chest 27 in `tower_3`; chest 87 in `ruins_4`; shop `1A`; shop `1B`; shop `1C` |
| `03` | Kite Shield | 4000 | chest 93 in `ruins_4`; chest 108 in `castle_2`; shop `1B`; shop `1C` |
| `04` | Bone Shield | 5000 | shop `1B` |
| `05` | Warrior Shield | 6000 | shop `1B` |
| `06` | Battle Shield | 7000 | chest 124 in `castle_3_b` |

## Accessory

| Id | Name | Price | Where |
|---|---|---|---|
| `01` | Reviving Mirror | 10000 | chest 14 in `tower_2`; chest 32 in `tower_4`; chest 62 in `ruins_2`; chest 84 in `ruins_4`; chest 112 in `castle_2`; chest 107 in `castle_2`; chest 151 in `platinum_1`; chest 156 in `platinum_2` |
| `04` | Spike Boots | 6000 | chest 111 in `castle_2` |

## Jade

| Id | Name | Price | Where |
|---|---|---|---|
| `01` | Life Jade | 4000 | shop `29` after flag 33; shop `2A` after flag 33 |
| `02` | Crimson Jade | 16000 | chest 37 in `house_interior`; shop `29` after flag 237; shop `2A` after flag 237; shop `2B`; shop `2C`; shop `2D` |
| `03` | Foundation Jade | 24000 | chest 1 in `tower_1`; shop `29` after flag 201; shop `2A` after flag 201 |
| `04` | Power Jade | 11000 | shop `29`; shop `2A` |
| `05` | Lightning Jade | 21000 | shop `29`; shop `2A`; shop `2B`; shop `2C`; shop `2D` |
| `06` | Anger Jade | 32000 | shop `29`; shop `2A` |
| `07` | Water Jade | 28000 | shop `29`; shop `2A` |
| `08` | Deceased Jade | 8000 | shop `29`; shop `2A` |
| `09` | Light Jade | 9000 | chest 48 in `ruins_1`; shop `29` after flag 248; shop `2A` after flag 248 |
| `0A` | Lightning Jade | 21000 | shop `2A` |
| `0B` | Anger Jade | 32000 | shop `2A` |
| `0C` | Water Jade | 28000 | shop `2A` |
| `0D` | Crimson Jade | 16000 | shop `2A` |

## Key

| Id | Name | Price | Where |
|---|---|---|---|
| `01` | Key to the Seal | 0 | chest 15 in `tower_2` |
| `02` | 3rd Floor Key | 0 | chest 12 in `tower_2` |
| `03` | 4th Floor Key | 0 | chest 23 in `tower_3` |
| `05` | Crossroads Key | 0 | chest 26 in `tower_3` |
| `06` | Sky Room Key | 0 | chest 31 in `tower_4` |
| `07` | Cave Room Key | 0 | chest 50 in `ruins_1` |
| `08` | Dark Room Key | 0 | chest 47 in `ruins_1` |
| `09` | Basement Key | 0 | chest 60 in `ruins_2` |
| `0A` | Detour Key | 0 | chest 29 in `tower_3` |
| `0B` | Bottomless Key | 0 | chest 52 in `ruins_2` |
| `0C` | Distance Key | 0 | chest 53 in `ruins_2` |
| `0D` | Office Key | 0 | chest 77 in `ruins_4` |
| `0E` | Flyer's Key | 0 | chest 66 in `ruins_3_c` |
| `0F` | Steel Sky Key | 0 | chest 75 in `ruins_3` |
| `10` | Invisible Key | 0 | chest 76 in `ruins_3` |
| `11` | Underground Key | 0 | chest 45 in `ruins_1` |
| `12` | Control Key | 0 | chest 94 in `ruins_4` |
| `13` | Preparation Key | 0 | chest 86 in `ruins_4` |
| `14` | Laboratory Key | 0 | chest 83 in `ruins_4` |
| `15` | Power Room Key | 0 | chest 90 in `ruins_4` |
| `16` | Oblivion Key | 0 | chest 133 in `ruins_3_b` |
| `1F` | Western Sky Key | 0 | chest 95 in `castle_1` |
| `20` | Ocean Key | 0 | chest 97 in `castle_1_c` |
| `21` | Under Ice Key | 0 | chest 106 in `castle_1_c` |
| `22` | Waterfall Key | 0 | chest 109 in `castle_2` |
| `23` | Flood Gate Key | 0 | chest 114 in `castle_2` |
| `24` | Wave Key | 0 | chest 127 in `castle_4` |
| `25` | Ice Key | 0 | chest 120 in `castle_3` |
| `26` | Water-Air Key | 0 | chest 125 in `castle_3_b` |
| `27` | Red Wing Key | 0 | chest 121 in `castle_3` |
| `28` | 1st Gate Key | 0 | chest 122 in `castle_3` |
| `29` | 2nd Gate Key | 0 | chest 118 in `castle_3` |
| `2A` | 3rd Gate Key | 0 | chest 116 in `castle_3` |
| `2B` | Sky Dragon Key | 0 | chest 142 in `droog_2` |
| `2C` | Land Dragon Key | 0 | chest 140 in `droog_2` |
| `2D` | Sea Dragon Key | 0 | chest 144 in `droog_3_b` |
| `2E` | Dead Dragon Key | 0 | chest 145 in `droog_3` |
| `33` | Silence Key | 0 | chest 149 in `platinum_1` |
| `34` | Castle Key | 0 | chest 150 in `platinum_1` |
| `35` | Endless Key | 0 | chest 154 in `platinum_2` |
| `36` | Spirit Key | 0 | chest 157 in `platinum_2` |
| `37` | Destruction Key | 0 | chest 148 in `platinum_1` |
| `38` | Platinum Key | 0 | chest 165 in `platinum_4` |
| `39` | Night Key | 0 | chest 158 in `platinum_3` |
| `3A` | Afterworld Key | 0 | chest 155 in `platinum_2` |
| `3B` | Entropy Key | 0 | chest 161 in `platinum_3` |
| `3C` | Fountain Key | 0 | chest 147 in `platinum_1` |
| `3E` | Duplicate Key | 0 | chest 38 in `weapon_shop` |
| `3F` | Duplicate Key | 0 | chest 39 in `weapon_shop` |

## Magic

| Id | Name | Price | Where |
|---|---|---|---|
| `02` | Magic Shot | 5000 | chest 10 in `tower_2`; shop `26`; shop `27`; shop `28` |
| `03` | Magic Shield | 6000 | shop `24`; shop `25` |
| `04` | Flame Ring | 22000 | shop `25` |
| `05` | Fire Ball | 14000 | shop `25`; shop `26`; shop `27`; shop `28` |
| `06` | Impulse | 8000 | shop `24`; shop `25` |
| `07` | Lightning | 32000 | shop `25` |
| `08` | Magic Missile | 9000 | chest 24 in `tower_3` |
| `09` | Bound | 7000 | shop `24`; shop `25` |
| `0E` | Slow | 5000 | shop `24`; shop `25` |
| `10` | Ghost | 31000 | shop `25` |
