# GTA VI pictures to generate (style B)

List of the pictures the GTA VI part still needs, with the exact ChatGPT prompt of each. Rules (studio norm
`docs/studio/marques/prompts-chatgpt.md` §8): every picture is a ChatGPT render made in Chrome, never drawn by a script;
one subject per picture; 1536 × 1024; no text, no logo, no real car model, no known person; a new chat per picture.

Export (sizes only, never retouch): keep the original PNG in `docs/studio/marques/sources/gta-docs-cartes/` (studio
repository), then from a folder that has playwright-core (`scripts/disdev_core/web`):

```
node ../../../outils/marques/export-cover.mjs <original.png> <gta-docs/assets/images/cards/NAME.webp> card [crop]
```

Crop: `0.05` for a portrait (keeps the head), default `0.5`.

## Style B: text to put before every subject

> Create an image, landscape 1536x1024. Drawn illustration (not a photo), two treatments in the same image: the background is made of large flat pastel areas without outlines (lavender, pink, peach, mint) with violet shadows; the subject is detailed, in natural colors, with a thin dark outline and a pink-violet rim light. Florida-like setting of the 2020s. One subject only, slightly cropped, calm composition. No text, no letters, no numbers, no logos, no real car model, no known person (invented faces).

Then add `Subject: ...` from the tables below.

## 1. Section cards (GTA VI home page)

| File | Used by | Subject | State |
|---|---|---|---|
| `vi-missions.webp` | card Missions | a man and a woman in casual clothes leaning over the hood of a dusty pickup truck, studying a paper map with marker circles, a duffel bag and a walkie-talkie next to the map, motel sign posts behind them, seen from slightly below | done 18/12 |
| `vi-weapons.webp` | card Weapons | still life on a workbench of a gun shop back room: an unloaded semi-automatic pistol, a revolver and a pump shotgun laid side by side on a canvas cloth, boxes of cartridges, a cleaning kit, pegboard with tools behind, no person | refused by ChatGPT 18/12 (rules on weapons): Jason decides |
| `vi-developers.webp` | card For developers | a developer's desk at night by a window over a pastel coastal skyline with palm trees: a laptop and a second monitor showing abstract colored code lines (no readable text), a notebook with a hand-drawn map sketch, a coffee cup, a small game controller, no person | done 18/12 |

Missions and developers are wired in `tools/build/sections/gta-vi.js`. For weapons, once a file exists: `weapons: { image: ART('vi-gameplay') }` → `ART('vi-weapons')`.

## 2. Mission chapters (page Missions, one card per chapter)

Moods only, never a spoiler of a mission. All five done 18/12 (chapter 3: check that the convertible does not look like a real model). The build takes `vi-chapter-<n>.webp` when it exists (`ownArt` in `tools/build/sections/gta-vi-story.js`).

| File | Chapter | Subject |
|---|---|---|
| `vi-chapter-1.webp` | 1 Just Like Paradise | a small wooden house on stilts by a quiet bay in the Keys at sunrise, a fishing boat tied to the dock, a beat-up pickup parked in the sand |
| `vi-chapter-2.webp` | 2 Paradise Lost | a motel parking lot at dusk after rain, a pickup truck with an open door, a scattered duffel bag on the wet asphalt, flashing light reflections in puddles (no police car visible) |
| `vi-chapter-3.webp` | 3 Tits Ass Drug Money | the neon-lit entrance of a nightclub on a busy city street at night, velvet rope, a parked luxury convertible of invented design |
| `vi-chapter-4.webp` | 4 Vice City, Baby | a beachfront avenue of pastel art-deco hotels at golden hour, palm trees, an invented 1980s-style wedge sports car driving by |
| `vi-chapter-5.webp` | 5 Top of the World, Ma | a penthouse rooftop terrace at night above a glowing coastal city, an empty pool with lights, two lounge chairs, distant fireworks |

## 3. Weapon categories (page Weapons, one card per category)

Still life only: the weapon lies on a surface, nobody holds it. **ChatGPT refused the first weapon still life (18/12, rules on weapons)**, so none of this section is made: Jason decides (pictures he supplies, or another subject). The build takes `vi-weapons-<slug>.webp` as soon as it exists (`ownArt` in `tools/build/sections/gta-vi-story.js`).

| File | Category | Subject |
|---|---|---|
| `vi-weapons-pistols.webp` | Pistols | an unloaded compact semi-automatic pistol of invented design with its magazine beside it on a gun shop counter, glass display case |
| `vi-weapons-revolvers.webp` | Revolvers | a six-shot revolver with a wooden grip on a leather holster, on a ranch-house table, a few loose cartridges |
| `vi-weapons-submachine-guns.webp` | Submachine guns | a compact submachine gun of invented design in an open hard case with foam cut-outs, in the trunk of a car |
| `vi-weapons-shotguns.webp` | Shotguns | a pump-action shotgun leaning against a wooden porch rail of a swamp cabin, a box of shells on the railing |
| `vi-weapons-assault-rifles.webp` | Assault rifles | an assault rifle of invented design on a gun-shop wall rack, other rifles blurred around it |
| `vi-weapons-tactical-rifles.webp` | Tactical rifles | a tactical rifle with a red-dot sight on a range shooting bench, ear muffs and a target stand in the distance |
| `vi-weapons-small-game-rifles.webp` | Small game rifles | a light bolt-action .22 rifle leaning on a tree trunk at the edge of a pine forest, a hunting backpack at its foot |
| `vi-weapons-sniper-rifles.webp` | Sniper rifles | a long bolt-action rifle with a scope resting on its bipod on a rooftop ledge, a city skyline far behind |
| `vi-weapons-machine-guns.webp` | Machine guns | a belt-fed light machine gun on its bipod on a sandbag in a military hangar |
| `vi-weapons-launchers.webp` | Launchers | a grenade launcher of invented design and an olive tube launcher laid on wooden crates in a warehouse |
| `vi-weapons-melee.webp` | Melee | a baseball bat, brass knuckles, a hammer, a golf club and a knife arranged on the workbench of a garage |
| `vi-weapons-explosives.webp` | Explosives | a frag grenade, a flash grenade and a bottle with a cloth wick on a crate in a dim storage room |

## 4. Gangs, services and jobs (one picture per entry, 70 entries)

Each entry card shows the glyph of its section (users, flag, tool) until its picture exists: the build takes
`vi-group-<id>.webp` as soon as the file is there (`viGroupArt` in `tools/build/sections/groups.js`). No real logo, no real police livery text: colours only, as in the data.

**State 18/12: all 70 done, none refused.** Portraits exported with crop `0.05` (marabunta-grande-m7, kordell-grants-crew,
giorgios-orca-team, pussy-palace-private-security, shakedowns, treasure-diving, stunts, ambrosia-bikers).
Prompt additions that were needed (the subjects below stay the reference):
- every car, SUV, van or truck: add *"The car must be a fictional design that does not resemble any real car brand or
  model: smooth wedge-shaped futuristic body, slim horizontal light-bar headlights, no grille, no badge or emblem"*
  (SUVs, pickups and trucks: *"rounded boxy body, simple flat grille, slightly toy-like proportions, no badge or emblem"*).
  Without it ChatGPT draws police sedans that look like a real American muscle sedan, and rounded "toy-like" cars with
  round headlights drift towards a real British compact: both were redone;
- watches (leonida-russian-mafia, fencing): *"of invented design, plain dials with no brand mark"* (the first render
  had crown-like marks on the dials and was redone).

**Redone 18/12 (second pass, none refused)** because they were still too close to real designs:
- `military`: the jet looked like a real stealth fighter. Now *"a fictional stubby twin-boom aircraft with no real
  design: short rounded central fuselage, two thin tail booms joined by one horizontal tail, straight wings; it must not
  resemble any real aircraft (no stealth fighter, no real jet), no insignia, no markings"*.
- `national-coast-guard`: the hull had the real-life slanted red and blue stripe. Now *"invented colour scheme: pale
  sand-beige hull with a single plain teal band along the waterline, off-white superstructure; pale sand-beige helicopter
  with a teal tail. No diagonal stripe, no slanted racing stripe, no red or blue stripe, no insignia"*.
- `fencing`: watches with a plain smooth round bezel, *"no octagonal, angular or screwed bezel anywhere"*.
- `national-park-rangers`, `hunting`: the short pickup addition still gave a real American heavy-duty truck face. What
  works: *"The pickup must be a fictional design that does not resemble any real car brand or model (not a Ford,
  Chevrolet, GMC, Ram or Toyota truck): compact rounded boxy body, short rounded hood, a simple flat smooth grille panel
  without slots or bars, slim horizontal light-bar headlights, slightly toy-like proportions, no badge or emblem"*.
- `watson-bay-police-department`, `vice-dale-police-department`, `vice-beach-police-department`,
  `ambrosia-police-department`: the wedge addition alone gave, twice out of four, a sedan close to a real electric
  luxury sedan. What works: *"The car must be a fictional design that does not resemble any real car brand or model (not
  a Tesla, Lucid, Dodge, Ford or Chevrolet): smooth wedge-shaped futuristic body with crisp angular faceted panels and a
  short high cabin, slim horizontal light-bar headlights, no grille, no badge or emblem. Police livery in colours only,
  no text, no star, no shield, no emblem"* (watson-bay was fine with the plain wedge addition plus the livery sentence).

### Gangs and crews (`vi-group-<id>.webp`)

| id | Subject |
|---|---|
| `ambrosia-bikers` | a biker in a leather vest beside his chopper in front of a sugar refinery in a small inland town |
| `keys-drug-runners` | a fast cigarette boat at a weathered dock in the Keys at dusk, packages under a tarp |
| `bank-robbers` | a getaway van parked in an alley behind a bank, masks and duffel bags on the passenger seat |
| `kalaga-radicals` | a camouflaged cabin with radio antennas in a dense pine forest on a mountain slope |
| `kingfishers` | an airboat in a swamp at sunset, cages and crates on board, cypress trees and an alligator |
| `kolt-and-associates` | a run-down family house in a port town with pill bottles on a kitchen table seen through the window |
| `marabunta-grande-m7` | a group of young men in blue clothing on a street corner of a low-rise neighbourhood, a mural wall behind |
| `final-chapter-mc` | a row of motorcycles outside a roadside biker clubhouse bar, string lights, a charity banner without text |
| `ptt-youngin` | teenagers filming each other with phones next to a tricked-out hatchback in a parking lot of a housing project |
| `criminals-independents` | a lone hideout in a storage lockup with an open safe and scattered bags |
| `cash-city` | bodyguards in streetwear standing by a black SUV outside a recording studio at night |
| `albanian-mob` | men in dark coats unloading crates from a container ship at night, port cranes |
| `leonida-russian-mafia` | a street vendor's open briefcase full of shiny fake watches on a beach boardwalk |
| `gonzales-criminal-ring` | an old beach hotel room turned into a stake-out, faded case files and photos on the bed |
| `cellerica` | a pastel-green wellness campus lobby with display stands of vape pens and smiling saleswomen |
| `chelonia` | an enamel pin of a stylised turtle lying on a cereal box (no letters) |
| `raul-bautistas-crew` | a heist team's planning table on a houseboat: blueprints, radios, a laptop, disguises on a chair |
| `kordell-grants-crew` | bodybuilders in a beach gym with weights, a duffel bag of cash on a bench |
| `brians-smuggling-crew` | an old marina boatyard with a seaplane at the dock and boats on trailers |
| `giorgios-orca-team` | former navy divers in wetsuits on a fast rigid inflatable boat at night near a naval air station |
| `dodos-rising` | animal-rights activists with blank placards in front of a fenced lot near an airport |

### Police and services (`vi-group-<id>.webp`)

| id | Subject |
|---|---|
| `police-vice-city` | a city police patrol car parked on a pastel street at sunset, lights off |
| `police-grassrivers` | a police car and an airboat on a swamp road, a helicopter far away |
| `police-boat` | a police patrol boat cutting through turquoise water, a helicopter above |
| `jail` | an empty prison corridor with cell bars and orange jumpsuits folded on a bench |
| `army` | an army duffel bag, dog tags and a folded uniform on a bed in a small house |
| `news-helicopter` | a news helicopter flying over a wooded mountain ridge |
| `serious-crime-task-force` | unmarked sedans of different colours parked outside an apartment block at dawn |
| `vice-dale-police-department` | a white and green county police car at an airport curb |
| `vice-beach-police-department` | a black and white police car parked in front of a beach parking garage |
| `ambrosia-police-department` | a white, black and gold small-town police car parked at a gas station |
| `belville-police-department` | a green and white police car in front of a modern suburban town hall |
| `watson-bay-police-department` | a white police car with black and blue stripes outside an old shared town hall building |
| `leonard-county-sheriffs-office` | a green and white sheriff's SUV on a rural county road |
| `lummox-county-sheriffs-office` | a black and gold sheriff's SUV parked outside a highway patrol station |
| `leonida-highway-patrol` | a black and tan highway patrol car on the shoulder of a long straight highway |
| `national-coast-guard` | a coast guard cutter and helicopter on open sea |
| `tactical-response-unit-special-task-force` | an armoured tactical truck with officers in blue digital camouflage (faces covered) |
| `bureau-of-liquor-tobacco-and-firearms` | black armoured trucks and agents in black jackets (no letters) at a raided warehouse |
| `federal-investigation-bureau` | a dim federal office with a seized server rack and evidence boxes |
| `international-affairs-agency` | a black sedan parked on an empty airstrip at night, a man in a suit waiting |
| `drug-observation-agency` | a tourist warning poster without letters on a pier noticeboard, a sniffer dog nearby |
| `military` | military hangars and a fighter jet on an island air station, palm trees |
| `leonida-department-of-corrections` | an all-white prison minibus at the gate of a correctional facility |
| `national-park-rangers` | a green ranger pickup at a wooden ranger station in a state park |
| `vice-dale-ocean-rescue` | a red lifeguard tower and a red rescue truck on a wide beach |
| `gruppe-sechs` | an armoured cash truck of invented design parked outside a bank |
| `bravo-security` | a white and blue armoured van in a city street |
| `bobcat-security` | a security camera on a wall corner of a shopping street |
| `pussy-palace-private-security` | guards in black polo shirts at the gate of a waterfront mansion |

### Jobs and activities (`vi-group-<id>.webp`)

| id | Subject |
|---|---|
| `music-label` | a recording studio control room with a mixing desk and a microphone booth |
| `club-dancers` | the neon bar of a strip club seen empty before opening, a pole on a small stage |
| `mod-shop` | a mechanic working under a lifted car in a custom garage |
| `stolen-goods` | a garage back room with a weapon locker and a safe, bags of stolen goods |
| `shakedowns` | a man counting crumpled cash at the counter of a small corner store |
| `gang-operations` | a gang hideout room with an open floor safe, drug packages and a collectible on a shelf |
| `bank-jobs` | a bank vault door half open, cash carts inside |
| `payday-loans` | a payday-loan storefront counter with a teller window and a back-room door |
| `smash-n-grabs` | a smashed jewellery display case in a pawn shop |
| `stick-ups` | a convenience store counter at night seen from the entrance |
| `fencing` | a fence's back room full of jewellery, watches and car parts on shelves |
| `kitty-litter-lab-raids` | a meth lab hidden in a trailer, a laundry van parked outside |
| `unique-races` | race cars of invented design lined up on a raceway starting grid |
| `stunts` | a motorcycle in mid-air over a ramp above a canal |
| `shooting-ranges` | an outdoor shooting range with lanes and paper targets |
| `hunting` | a hunter's pickup with a deer carcass in the bed outside a hunting supply shop |
| `treasure-diving` | a diver near a sunken wreck with gold coins on the sand |
| `smuggling-flights` | a small propeller plane on a dirt strip in the Keys, crates being loaded |
| `ride-hailing-and-taxis` | a taxi and a ride-hailing car waiting at a city curb |
| `challenges` | a collage-like still life of sports shoes, a car key, binoculars and a shopping bag on a table |
