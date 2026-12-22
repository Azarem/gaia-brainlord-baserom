# Brain Lord: step-by-step walkthrough (notes)

Plan item 11.0. A step-by-step route merged from two guides, written in our own words. These are claims to check against the ROM and Mesen2, not ground truth. Each section names its source. Where the two guides disagree, the line says so (see also "Conflicts" at the end).

Sources:
- [GF] R0CKv1LLAN, "Brainlord FAQ v2.0" (2001), GameFAQs. Local copy: `sources/R0CKv1LLAN.txt` (line numbers given as `GF:NNN`).
- [PG] pixelguides.org/brain-lord chapter pages (see `route-and-systems.md` for the list).

Naming: [GF] spells the companions Kashian, Ferris, Barness, Rein; [PG] has Kasian and Farris in places. The game spells them as [GF] does. [GF] calls the Abell Ruins the "Ancient Ruins".

Controls used below: A jumps (also used at the Droog statue, GF:492); X at a door prompt (GF:446); hold the weapon button until the blue bar fills, then release, to cast the equipped magic; L/R switch magic (GF:919).

---

## 1. Arcs (start)

[GF:55–72, PG town-of-arcs]

1. You start in the inn: save.
2. Big house in the northeast of town: a woman by the stairs asks you to clear the mice from her attic. Accept, go up, kill every mouse, then open the two chests: **Buckler** (equip it) and **Scrap of Paper** (a hint about the Tower of Light).
3. Visit **Marlon the blacksmith**: he asks for dragon scales from the Tower of Light.
4. Go to the town gate toward the Tower of Light and talk to the guard: he now lets you through. So the gate guard opens after the attic and Marlon's request ([GF:64–67]). Which of the two (or both) sets the flag is not confirmed.
5. Outside, go north to a ledge, jump up, enter the cabin. Downstairs, kill the red demons, then open the chests: money and the **Crimson Jade** (fire fairy). Continue to the tower.

Note [GF:75–77]: the small blue things enemies drop are experience that only the fairies collect; two jades can be out at once.

Mesen2 (us): our `us_town_outside` state stands at the **south** road, where a guard says it leads to Toronto. Per [GF:322–325] the road to Toronto is taken after the Abell Ruins ("Arcs, final time" below), so that guard is presumably the late-game gate. Not confirmed.

## 2. Tower of Light

[GF:80–183, PG tower-of-light]

**Floor 1.** Two paths. Left: save statue and Kashian. Right: skulls and skull knights, then the stairs.

**Floor 2.**
- Go left, talk to Ferris. Boulder onto the switch: left ×2, down ×3, left ×11, up ×2. The door opens.
- Next room, left door: Ferris is scared of mice; kill them, open the chest: **Magic Shot**; talk to Ferris to learn to use it.
- Follow the path, enter the door, solve the picture puzzle (the guide's pictures are not in the text copy). It opens a door on the right: **Heart**, **Reviving Mirror**, and a fountain that restores life.
- Back in the hall go left; floor squares mark spikes. Door at the end: an **Apple** on the left, a platform maze to the right.
- Down through two platform mazes, then left: a hall with three doors.
  - Door 1: spiked hall, chest with a **Warp Gate**.
  - Door 2: orange balls (faster than you): **Key to the Seal**.
  - Door 3: spiral hall: **Long Bow**.
- Back up to the first platform maze, left to the locked door: open with the Key to the Seal. Platform maze up and right: **Chain Mail**.
- Continue up the hall, last door (spike panels): **Drop of Protect**.
- Next door: push the stone statue aside (don't fight it): **third floor key**. Push the odd-looking wall: hidden stairs. Down: left hall **Foundation Jade**, right hall **Cheese** and a **Source of Power**.
- Last locked door (third floor key): rock-and-ball switch puzzle; [GF:126–135] gives the full push order.
- Talk to Kashian: **X-Ray Glasses**. Stairs up.

**Floor 3.**
- Save. Right door: the floor blinks to show which tiles are real. Door at the end: **Detour Key** up top, then use it on the door you came through.
- Left door: platforms to the **Round Shield** and **Iron Sword**.
- Salesman's room: down and right, push the rock to reach a door; around the pit, left door: ball puzzle (middle ball up; middle of the next three across, the other two down). Mini-boss. Hit the chest twice with Magic Shot, cross: **Crossroads Key**.
- Pit room, right door: **Heart** below. Up: push two steel balls up, rock onto the right-corner switch: **Magic Missile**. To leave, cover the two lower switches and the left-corner one.
- Salesman's room: rock onto the other switch, other door: **Drink**.
- Lower door of the main hall: Crossroads Key on the right door; lead an orange ball onto the switch and slip through. Talk to Barness, then Rein, then Barness again. In the room, lead the orange balls down, push the rock: **4th floor key**.
- Back where the Crossroads Key was used: talk to Ferris, open the locked door with the 4th floor key, door at the end, stairs up.

**Floor 4.**
- Save. Left and down, jump to the platform on the right, drop, continue right: **Heart**.
- Back to the start, go right, talk to Kashian, continue down; right, jump across, up, then all the way down: **Sky Room Key**.
- From the room's centre drop onto the moving platform; a timed run of platforms. Sky Room Key on the locked door, go left.
- **Boss** ([GF] "The Big Bug", [PG] Giant Cockroach). Then **Dragon Scale** and a **Warp Gate**; warp out.

Boss notes [GF:690–694]: stand in the middle on the rug and use the sword; kill the small bugs it sends; it turns red when nearly beaten.

## 3. Arcs, then the tunnel

[GF:186–192, PG abell-ruins]

- Give the scale to Marlon: he opens a tunnel.
- Rocks in the tunnel need an axe: buy the **Battle Axe** in the store's basement ([GF]; [PG] says the barn).
- A cave follows (scorpions poison). It exits at the Abell (Ancient) Ruins.

## 4. Abell Ruins ("Ancient Ruins")

[GF:196–317, PG abell-ruins]

**Floor 1.**
- Save. Room left of the save statue: **Light Jade** at the end of the hall.
- Next door on the left (follow the conveyor): Barness, **Warp Gate**, **Drink**.
- Left, round the corner, first of two doors and on (use the Light Jade if dark): jump the electric panels, **Heart**, step on the switch. Second door: **Drop of Protect**.
- Right, next door: Kashian and Barness.
- Past two locked doors, next door: kill the robot, platform over electric panels, down, jump, bottom door; platforms to the middle chest: **Cave Room Key**.
- Southwest locked door (Cave Room Key): switch, hall, door, up: **Dark Room Key**.
- Circle left from the save statue to its locked door: hall, switch, door, kill three enemies, press the switches right to left, Magic Shot the pink enemy: **Underground Key**. Use it on the last locked door, step on the switch, talk to Rein, stairs up.

**Floor 2.**
- Save, talk to Barness. Left, first door, switch; two doors (4-switch and 2-switch rooms). Push 2 rocks down: **Bottomless Key**. Push the 4 rightmost rocks onto the other set: **Banded Mail**.
- Left along the conveyor, past a closed door, next door: **Morning Star**, Ferris.
- Right, next door: flip the square switch, kill the pigs, read the plaque; switches 2nd, 5th, 3rd (from the left). Next room: plaque, switches 3rd, 6th, 5th ("365 days"): **Cheese** and **Boomerang**.
- Bottomless Key door: platforms up, electric panels, more platforms left-up-right, kill the enemies: **Distance Key**. Odd wall to the north: stairs to a **Source of Power**.
- Left, first door, Distance Key on the locked door: push all three onto their switches together, hold Up at the door. Left past a locked door, down: two rocks on the two leftmost switches, lead the orange ball to the far right wall and run for the door as it crosses the last switch: **Basement Key**; the chest is a mimic.
- One room back, Basement Key on the locked door; armour shop; stairs up.

**Floor 3.**
- Up to save. Platforms down, left, up; at a closed door, go right onto a moving platform: **Heart**.
- Plaque; push the left pillar right ×4; door: Rein gives the **Oblivion Key**; use it on the bottom door.
- Upper door: platforms to the north wall, left to the corner, down (hard platforming), down-left, door: switch, kill the pink enemy: **Flyer's Key**.
- Back past Rein, out the Oblivion door, save, Flyer's Key door: down-left, door, right-down-up: **Steel Sky Key** and **Invisible Key**.
- Northwest corner: plaque and locked door. Drop into the hole behind: **Warp Gate** and **Heart**. Invisible Key on the door; next door: X-Ray Glasses show the floor. Stairs up.

**Floor 4.**
- Save. Platform down-left, nearest door: **Cape** first chest, then the other chests while dodging orange balls; the **Power Room Key** is the one that matters. Take the Cape off afterwards ([GF]).
- Platform down-right, hall, door: rock/ball puzzle (R1 upper rock, R2 lower, B1 upper ball, B2 lower): R1 R,R,D,D · B2 R,U · R1 U · B1 R,U · R1 U,L,L,L,U,U · B1 L · R1 D,L,U · R2 R,R,U,U,U,U,U. Next room: **Kite Shield** and **Control Key**.
- Platform all the way down-left, Power Room Key: bouncing light balls, two rooms: **Laboratory Key** and **Reviving Mirror**.
- Up and round to a plaque; jump off in front of it into two chests.
- Right, Steel Sky Key door: **Steel Buster**. Warp back to floor 4.
- Up past two plaques to the north wall, right, Control Key door: switches 4, 1, 2, 6 (from the left); kill the pink enemy: **Drop of Protect** and **Office Key**.
- Centre of the floor: Office Key, then Laboratory Key: **boss** ([GF] "Gravity Machine", [PG] Gran Slam).
- Behind it: **Silver Plaque**, **Preparation Key**, **Round Shield**. A plaque gives directions to the equipment room: Preparation Key; the middle chest is a mimic; **Gold Bullion**, **Source of Power**, **Iron Sword**, **Ancient Coin**. Warp to Arcs.

Boss notes [GF:695–700]: use a ranged weapon; it can only be hit while its eye is open; stay far away so its pull doesn't catch you, jump back from the metal balls, and hit it after each pull.

## 5. Arcs, final time, and the road to Toronto

[GF:322–325]

- Show the **Silver Plaque** to the old man in the "mouse house" (the house with the attic).
- Then head to Toronto; the field is simple. This is presumably what opens the south road (see Arcs above). Not confirmed.
- [PG] says the Toronto road dialogue points west but the real route is southeast.

## 6. Toronto

[GF:329–346, PG town-of-toronto]

- Library (upper east of town): trade the Silver Plaque to the old man for the **Life Jade** ([PG] names him Reubens).
- Vanessa's house: a scene with Rein.
- Weapon shop: behind the counter, talk to the man on the right; upstairs, two **Duplicate Keys**.
- Arena building, back room: give a Duplicate Key to the man, which allows arena fights. In the arena talk to Ferris, then the man behind the counter; back room: the other Duplicate Key on the locked door, defeat the man, talk to the one blocking the door. The arena now pays well.
- Hotel, right-hand room: Ferris opens a warp to the **Barren Land**; find the other warp there to the **Ice Castle**.

## 7. Ice Castle

[GF:350–468, PG ice-castle]. The castle cannot be revisited after its boss [PG faq]; its treasure is lost then.

**Floor 1.**
- Save, cross the water avoiding the spike balls. Room with Rein (spike panels): chest **Western Sky Key**, used on the door left of the exit.
- Left across the ice (fat pigs); at the fork take the upper path. Next rooms: jump the top switch for a **Heart**, push the steel ball right, south door; stay between the moving spike rows and dodge orange balls; a room with three minor chests; spikes; lure the orange balls off the staircase; spike-panel room; push the ice block up and wait for the blocks to shift.
- **Ocean Key**. Back to Rein's room, Ocean Key on the right-hand door (don't drink the water). Downstairs: Rein and the hostages.
- Back up, other door: right then down **Black Gold Helm**. Jump the holes on the left, up the stairs, jump left, down, jump right: a chest holds the **Under Ice Key**. Drop through a hole to return.
- Under Ice Key door: talk to Ferris; right along the north wall, down, right, push the ice block right, down into the door. Get the **Heart** in the chest first, then: second ball right, down; first ball left, down, right, down. Falling into the hole resets the room.
- North door of the previous room: Kashian, then stairs down.

**B1.**
- Save; avoid the flying balls. Three doors: upper right has spike panels and a **Reviving Mirror**; upper left is Barness (heals and sells); lower leads down to more hostages.
- Door, left (careful), Rein, other door, left across ice, bottom door: walk down to the 6th tile and jump the 7th: **Kite Shield** and **Waterfall Key**.
- Platforms, right, door: kill the robot: **Reviving Mirror** (the guide says not to read the plaque).
- Two rooms back, Waterfall Key on the upper door; left past a locked door, other door: bottom switch, rock left, middle ball up, ice block right, middle ball up, left ball right then up, top ball right, bottom ball up, rock up twice. Hall, exit, down-right, push the ball, stairs down.

**B2.**
- Save, talk to Ferris. Press the buttons right to left, exit. A plaque-and-switch room: read the left plaque, press the near right switch, go right without touching switches, read and follow that plaque; read the left plaque again; middle switch; read the right plaque; bottom switch; at the right plaque toggle the bottom switch, face the door and press the last switch. ([GF:416–421]; the order is easy to misread.)
- Rein; next door; left and down: **Water-Air Key**; back to save. Water-Air Key on the left door: either door, then the open one: **second Gate Key**. Back through the right door, then the other left door: fall into the water: **Warrior's Helm**.
- Ice guard room: three keys. **Red Wing Key** on the upper door: **Fire Sword**.
- Main hall, left: **first Gate Key** door. Save. **Ice Key** door: melt the ice blocks with the Fire Sword; Kashian; **Heavy Maul**.
- Back to where Rein mentions the spike shoes, lower-right door, two rooms on, then back to the floor 1 ice block that could not be broken: melt it, stairs down: **Stop** medallion. Continue left breaking ice: **Flood Gate Key** and a **Power Capsule**.
- Back to the spike-shoes room, up, Flood Gate Key door, past three switches, press X at the door; follow the water, down the hole, up by platform, door; dodge scorpions: **third Gate Key** and **Meat**.
- B2: third Gate Key on the last locked door, right, stairs down.

**B3.**
- Ride the current down, save, left door. Puzzle (R1 upper rock, B1 upper ball, B2 lower ball, R2 lower rock): R1 DDR · B1 DL · R1 UUULLL · R2 UR · B2 U · R2 RUL · B1 U · B2 R · R2 RDDDL · B1 D · R2 RRRRRLLLL. Next room: **Wave Key** and a **Warp Gate**.
- Two rooms back, save, right: Wave Key door; follow the current, out, down; against the current; right for a **Drink**, then left; stairs down; **boss** ([GF] "Ramus", [PG] Ghost Trio; [PG faq] says the boss is the Ghost Trio, not Ramus). Afterwards, the back room.

Boss notes [GF:701–704]: green and blue ghosts; cast Stop and they turn brown and can be hit; attack one at a time from behind; the floor is ice with holes. [GF:931]: Stop is the only way to hurt them.

## 8. Toronto, then Arcs: the Sapphire

[GF:472–485, PG droog-volcano]

- Back in Toronto Ferris reveals her secret; you receive the **Ice** medallion.
- Library basement: you are told to find Roun.
- Arcs: in the hotel, talk to the man in the blue suit; then the school: behind the large statue, up two flights: Roun gives the **Sapphire**.

## 9. Droog Volcano / Caverns

[GF:489–557, PG droog-volcano]

- Leave Arcs; at the fork go right; at the statue press A ([GF]; [PG] says the statue southwest of Arcs). You are taken elsewhere: down, round a corner, climb as high as possible, keep right and drop down until an opening appears.
- **1F:** cross the bridge, save. Round the lava to the left, door: the blocks rearrange as you walk; keep walking until the western door at the north wall is reachable. Stairs up.
- **2F:** save; same trick, door west of the one you came out of: **Land Dragon's Key**. Northeast corner, stairs down; down and up a different stair.
- **2F (other side):** Land Dragon's Key door: **Sky Dragon's Key**. Back to 1F, up to 2F, down-right door: **Rock Breaker**. Down a staircase.
- **1F:** if the chest is unreachable, leave and re-enter: **Lightning Bow**. Back to the entry floor, to the silent rocks, easternmost door with the Sky Dragon's Key, stairs down.
- **B1:** save; left and down: **B2** **Cheese**; back. Right, down, door, platforms: **Dead Dragon Key**. Lower left door, moving floor, up: **Sea Dragon Key**. Sea Dragon Key door, winding hall, stairs down.
- **B2:** save; Dead Dragon Key door, bridge, door: the **Fire Drake**, the last dragon. No fight; it raises your stats ([PG]: +5 Power, +10 Guard). Return to Toronto.

## 10. Invaded Toronto and the Worm Hole

[GF:560–570, PG invaded-toronto-insect-tunnels]

- Hotel room, then follow the bugs to a portal in the southeast corner of town.
- Worm Hole: three tunnels joined by holes. [GF:566–570] gives the turns: down; right, up, round, up, right, down, round, up, into the hole; down, left, up, left, down, left, down, along the path, into the hole; follow the path up to the last hole: Platinum Shrine.

## 11. Platinum Shrine

[GF:573–684, PG platinum-shrine]

- **1F:** some statues come alive; then save, door, stairs up.
- **2F:** right and down quickly (crumbling tiles), stairs down.
- **1F (lower):** lower door, out another; switches West, North, East, South: **Platinum Helm**. Back, up, door, winding hall, a dark zone (navigate by trial): right room **Reviving Mirror**; middle room another dark zone: **Silence Key**; left room (Silence Key): **Castle Key**. Out, stairs up.
- **2F:** left past a staircase, Castle Key door, up-right, kill the "silver sucking machines": **Endless Key**; left, Endless Key door: **Spirit Key**; right past the staircase, Spirit Key door, long hall, Barness, stairs up.
- **3F:** save; down the hall, right door; middle warp, then right warp, then out: round the room for the **Royal Armor**. Back to the hall, left door: right round the wall to a solid platform, kill the machines, up-right to the middle, push both rocks onto their switches, jump diagonally to the door: **Night Key**. Night Key door on the right, hall, Rein, stairs up.
- **4F:** save; left: Barness gives the **Phaser** (makes bridges). Up, left, down, door: **Source of Power**. Back, down, door, second-to-last door on the left: Phaser up-left, door: **Great Axe**. Third door on the left: all the way up: **Platinum Key**.
- **3F:** Platinum Key on the leftmost locked door of the main hall: **Platinum Sword**.
- **2F:** Phaser down to a **Reviving Mirror**, continue down, floating platform, stairs down.
- **1F:** dark zone; second door **Destruction Key**; first door (Destruction Key): **Fountain Key**. Warp to 4F.
- **4F:** Phaser down, door, far left, Fountain Key door, twisting hall with a **Heart**, stairs down.
- **3F:** large dark zone; stairs down to a **Drop of Protect**; right to a door, stairs down.
- **2F:** up a flight: **Drink** and **Entropy Key**. Back, down, another room: grey ball L,U,L,D,L, then lead the orange ball onto the last switch (enter from the right-hand door so it doesn't stick). Next: dodge orange balls, push the blue balls left, hide in the gaps. Next: top grey ball left then up; push the blue ball up or down to set it bouncing; push the other grey ball left so the bouncing ball stops it; grey ball onto the last switch: **Afterworld Key**. Warp to 4F.
- **4F:** the long corridor, second-to-last door on the left, Phaser bridge, Afterworld Key, then the Entropy Key on the last door. Equip your best gear and a Reviving Mirror: **final boss** ([GF] "Demon King", [PG] Bellstorm).

Boss notes [GF:705–708]: hit the tail from range with the Morning Star (the tail strikes back); when the face breaks off, attack it (it speeds up); then hit the body with the strongest weapon. [PG] gives the order tail, head, right arm, left arm, body.

---

## Conflicts between the guides

| Topic | [GF] | [PG] |
|---|---|---|
| Boss names | Big Bug, Gravity Machine, Ramus, Demon King | Giant Cockroach, Gran Slam, Ghost Trio, Bellstorm |
| Magic Missile | walkthrough: Tower floor 3 (GF:156); magic list: "Ancient Ruins" (GF:926) | Tower of Light |
| Ice medallion | walkthrough: given in Toronto after the Ice Castle (GF:475); magic list: "Droog Caverns" (GF:933) | "before Droog Volcano" |
| Stop | found under a melted ice block on Ice Castle floor 1 (GF:440–442) | found (magic page) / given by Rein (Ice Castle page) |
| Battle Axe | store basement in Arcs | the barn |
| Droog statue | right at the fork outside Arcs, press A | statue southwest of Arcs |
| Bows | Long, Silver (6), Lightning | Long, Heavy (6), Lightning |
| Final boss parts | tail, face, body | tail, head, right arm, left arm, body |

Items [GF] lists that [PG] does not: Wind Shoes (avoid traps), Barrier Capsule (double defence for a while), Speed Capsule (double speed for a while), Spike Shoes (no slipping on ice; [PG] "Spike Boots"), Arena shield. [GF] also lists unnamed armour (defence 20, and 10 with speed) and three unnamed helmets (14, 16, 17), which may be unused items in the ROM's tables: worth checking in Phase 6.

Status [GF:908–913]: Poison (bubbles, HP drains; Antidote Herb; scorpions). Numbness (blue flashes, slows movement; Cape Herb; the large flying brains).

## What the ROM says

Checked against [places.md](places.md), [item-locations.md](item-locations.md) and the texts of the US ROM:

| Topic | ROM |
|---|---|
| Names | the companions are Kashian, Ferris, Barness and Rein. Ramus calls himself the owner of the Ice Castle. The texts use both "Demon King" and "Bellstorm" (a very strong Dragon) for the last enemy. "Big Bug", "Gravity Machine", "Giant Cockroach", "Gran Slam" and "Ghost Trio" were not found in the texts |
| Magic Missile | chest 24 on the third floor of the Tower of Light: both step-by-step routes are right, the magic list of [GF] is not |
| Stop | no chest holds it; it is given by the text of persons 192 and 193 in `castle_2`, the scene with Rein and Vanessa |
| Ice | no chest holds it; Ferris gives it in a text that names Droog as the place to use it |
| Phaser | no chest holds it; Barness gives it on `platinum_4` |
| Battle Ax, second bow | "Battle Ax" is sold by the first weapon list (`[ShopWeapons1]`); the bow with attack 6 is the "Heavy Bow" |
| Dragon Scale | Marlon first speaks of 10,000 G, then pays 2,000 G |
| Reviving Mirrors | 8 chests: Tower 2 and 4, Ruins 2 and 4, Castle 2 (two), Platinum 1 and 2. Exactly the list of [PG] |
| Spike Shoes | the item is called "Spike Boots", chest 111 on `castle_2` |
| Buckler, Scrap of Paper | chests 35 and 34 in `arcs_interiors_b`, the place with the mice |

The "Wind Shoes", "Speed Capsule" and the helmets with 14 to 17 defense of [GF] are in no chest and no shop list.
