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

All three are wired in `tools/build/sections/gta-vi.js`: the build takes the file when it exists (`vi-missions`, `vi-developers`, `vi-weapons`); without `vi-weapons.webp` the Weapons card keeps its frame on the neutral background.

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

## 5. Weapon pictures (page of each weapon category, one card and one sheet per weapon, 66)

The Weapons pages are now built like GTA V: one card per weapon with a 16:9 picture, then a sheet per weapon. The picture slot is wired on the final file name `assets/images/vi/weapons/<id>.webp` (the build takes the file when it exists; until then the card keeps its frame on the neutral background of the theme, no stand-in picture). GTA V shows one picture of the object on a plain background per weapon (FiveM documentation); GTA VI has no such source, so these are objects, not scenes.

**Object render (style C, same role as the GTA V weapon pictures), text to put before every subject:**

> Create an image, landscape 1536x1024, transparent background (PNG with alpha). Drawn illustration (not a photo): a single object, side view, centered, detailed, in natural colors, thin dark outline, soft pink-violet rim light. The object fills about 70 percent of the width and keeps wide empty margins above and below (the picture is cropped to 16:9 afterwards). No background, no floor, no shadow, no hand, no person, no text, no letters, no numbers, no logo, no brand mark; the design must be invented and must not resemble any real model.

Then add `Subject: ...` from the table. Export: `node ../../../outils/marques/export-cover.mjs <original.png> <gta-docs>/assets/images/vi/weapons/<id>.webp card` (960x540 WebP, alpha kept). **Risk:** ChatGPT refused the weapon still life of section 1 on 18/12. If it refuses these too, Jason decides: other wording (an "inventory icon of a prop"), pictures he supplies, or no picture (cards stay on the neutral frame).

| File | Category | Subject |
|---|---|---|
| `scorpio-nipper-38.webp` | pistol | a compact semi-automatic pistol of invented design (display name "Scorpio Nipper .38", never written on the image), unloaded, side view |
| `girardi-es9.webp` | pistol | a compact semi-automatic pistol of invented design (display name "Girardi ES9", never written on the image), unloaded, side view |
| `klose-k17.webp` | pistol | a compact semi-automatic pistol of invented design (display name "Klose K17", never written on the image), unloaded, side view |
| `duke-1922.webp` | pistol | a compact semi-automatic pistol of invented design (display name "Duke 1922", never written on the image), unloaded, side view |
| `girardi-es18.webp` | pistol | a compact semi-automatic pistol of invented design (display name "Girardi ES18", never written on the image), unloaded, side view |
| `klose-k17-mcd.webp` | pistol | a compact semi-automatic pistol of invented design (display name "Klose K17 MCD", never written on the image), unloaded, side view |
| `schlamm-drx.webp` | pistol | a compact semi-automatic pistol of invented design (display name "Schlamm DRX", never written on the image), unloaded, side view |
| `fairview-kalinga-50.webp` | pistol | a compact semi-automatic pistol of invented design (display name "Fairview Kalinga .50", never written on the image), unloaded, side view |
| `wortham-wcr1.webp` | revolver | a six-shot revolver of invented design (display name "Wortham WCR1", never written on the image), unloaded, side view |
| `hawk-and-little-38.webp` | revolver | a six-shot revolver of invented design (display name "Hawk & Little .38", never written on the image), unloaded, side view |
| `duke-mustang-357.webp` | revolver | a six-shot revolver of invented design (display name "Duke Mustang .357", never written on the image), unloaded, side view |
| `scorpio-akulus.webp` | revolver | a six-shot revolver of invented design (display name "Scorpio Akulus", never written on the image), unloaded, side view |
| `hawk-and-little-morgan.webp` | revolver | a six-shot revolver of invented design (display name "Hawk & Little Morgan", never written on the image), unloaded, side view |
| `wortham-w-10.webp` | submachine gun | a compact submachine gun of invented design (display name "Wortham W-10", never written on the image), unloaded, side view |
| `zhang-wu-type-9.webp` | submachine gun | a compact submachine gun of invented design (display name "Zhang Wu Type 9", never written on the image), unloaded, side view |
| `bzi-vatra.webp` | submachine gun | a compact submachine gun of invented design (display name "BZI Vatra", never written on the image), unloaded, side view |
| `deever-tech-dsg.webp` | submachine gun | a compact submachine gun of invented design (display name "Deever Tech DSG", never written on the image), unloaded, side view |
| `schlamm-dw-9.webp` | submachine gun | a compact submachine gun of invented design (display name "Schlamm DW-9", never written on the image), unloaded, side view |
| `vom-feuer-vf5.webp` | submachine gun | a compact submachine gun of invented design (display name "Vom Feuer VF5", never written on the image), unloaded, side view |
| `vom-feuer-vf5c.webp` | submachine gun | a compact submachine gun of invented design (display name "Vom Feuer VF5C", never written on the image), unloaded, side view |
| `adb-pd-90.webp` | submachine gun | a compact submachine gun of invented design (display name "ADB PD-90", never written on the image), unloaded, side view |
| `fortune-and-son-moreland-850.webp` | shotgun | a shotgun of invented design (display name "Fortune & Son Moreland 850", never written on the image), unloaded, side view |
| `fortune-and-son-gorse-425.webp` | shotgun | a shotgun of invented design (display name "Fortune & Son Gorse 425", never written on the image), unloaded, side view |
| `shrewsbury-drifter.webp` | shotgun | a shotgun of invented design (display name "Shrewsbury Drifter", never written on the image), unloaded, side view |
| `shrewsbury-hobo.webp` | shotgun | a shotgun of invented design (display name "Shrewsbury Hobo", never written on the image), unloaded, side view |
| `mason-and-keen-longshot.webp` | shotgun | a shotgun of invented design (display name "Mason & Keen Longshot", never written on the image), unloaded, side view |
| `mason-and-keen-shortstraw.webp` | shotgun | a shotgun of invented design (display name "Mason & Keen Shortstraw", never written on the image), unloaded, side view |
| `girardi-az1200.webp` | shotgun | a shotgun of invented design (display name "Girardi AZ1200", never written on the image), unloaded, side view |
| `girardi-verro.webp` | shotgun | a shotgun of invented design (display name "Girardi Verro", never written on the image), unloaded, side view |
| `girardi-super400.webp` | shotgun | a shotgun of invented design (display name "Girardi Super400", never written on the image), unloaded, side view |
| `kozlov-kvga-12.webp` | shotgun | a shotgun of invented design (display name "Kozlov KVGA-12", never written on the image), unloaded, side view |
| `goodwin-comshot-12.webp` | shotgun | a shotgun of invented design (display name "Goodwin Comshot 12", never written on the image), unloaded, side view |
| `kozlov-kz-59.webp` | assault rifle | an assault rifle of invented design (display name "Kozlov KZ-59", never written on the image), unloaded, side view |
| `duke-556.webp` | assault rifle | an assault rifle of invented design (display name "Duke 556", never written on the image), unloaded, side view |
| `kozlov-hind.webp` | assault rifle | an assault rifle of invented design (display name "Kozlov Hind", never written on the image), unloaded, side view |
| `hillinger-heathen.webp` | assault rifle | an assault rifle of invented design (display name "Hillinger Heathen", never written on the image), unloaded, side view |
| `adb-fra.webp` | assault rifle | an assault rifle of invented design (display name "ADB FRA", never written on the image), unloaded, side view |
| `vom-feuer-vf-g1.webp` | assault rifle | an assault rifle of invented design (display name "Vom Feuer VF-G1", never written on the image), unloaded, side view |
| `hawk-and-little-mediator.webp` | tactical rifle | a tactical rifle with a red-dot sight of invented design (display name "Hawk & Little Mediator", never written on the image), unloaded, side view |
| `wortham-w-14.webp` | tactical rifle | a tactical rifle with a red-dot sight of invented design (display name "Wortham W-14", never written on the image), unloaded, side view |
| `hillinger-m306.webp` | tactical rifle | a tactical rifle with a red-dot sight of invented design (display name "Hillinger M306", never written on the image), unloaded, side view |
| `hillinger-m306-tmr.webp` | tactical rifle | a tactical rifle with a red-dot sight of invented design (display name "Hillinger M306 TMR", never written on the image), unloaded, side view |
| `wortham-w-22.webp` | small game rifle | a light bolt-action .22 hunting rifle of invented design (display name "Wortham W-22", never written on the image), unloaded, side view |
| `fortune-and-son-laird-350.webp` | sniper rifle | a bolt-action rifle with a scope of invented design (display name "Fortune & Son Laird 350", never written on the image), unloaded, side view |
| `shrewsbury-sm-69.webp` | sniper rifle | a bolt-action rifle with a scope of invented design (display name "Shrewsbury SM-69", never written on the image), unloaded, side view |
| `shrewsbury-sms-01.webp` | sniper rifle | a bolt-action rifle with a scope of invented design (display name "Shrewsbury SMS-01", never written on the image), unloaded, side view |
| `fairview-ff-sr.webp` | sniper rifle | a bolt-action rifle with a scope of invented design (display name "Fairview FF-SR", never written on the image), unloaded, side view |
| `fairview-ff-50.webp` | sniper rifle | a bolt-action rifle with a scope of invented design (display name "Fairview FF-50", never written on the image), unloaded, side view |
| `adb-m350.webp` | machine gun | a light machine gun of invented design (display name "ADB M350", never written on the image), unloaded, side view |
| `goodwin-lmg-6.webp` | machine gun | a light machine gun of invented design (display name "Goodwin LMG 6", never written on the image), unloaded, side view |
| `hillinger-boomer.webp` | launcher | a launcher of invented design (display name "Hillinger Boomer", never written on the image), unloaded, side view |
| `deever-tech-glr40.webp` | launcher | a launcher of invented design (display name "Deever Tech GLR40", never written on the image), unloaded, side view |
| `hauners-h-at.webp` | launcher | a launcher of invented design (display name "Hauners H-AT", never written on the image), unloaded, side view |
| `baseball-bat.webp` | melee | baseball bat, plain everyday object, side view |
| `brass-knuckles.webp` | melee | brass knuckles, plain everyday object, side view |
| `hammer.webp` | melee | hammer, plain everyday object, side view |
| `golf-club.webp` | melee | golf club, plain everyday object, side view |
| `knife.webp` | melee | knife, plain everyday object, side view |
| `heavy-duty-blade.webp` | melee | heavy-duty blade, plain everyday object, side view |
| `wrench.webp` | melee | wrench, plain everyday object, side view |
| `pool-cue.webp` | melee | pool cue, plain everyday object, side view |
| `switchblade.webp` | melee | switchblade, plain everyday object, side view |
| `flash-grenade.webp` | explosive | flash grenade, plain everyday object, side view |
| `frag-grenade.webp` | explosive | frag grenade, plain everyday object, side view |
| `molotov.webp` | explosive | molotov, plain everyday object, side view |
| `sticky-bomb.webp` | explosive | sticky bomb, plain everyday object, side view |

## 6. Mission pictures (page of each chapter, one card and one sheet per mission, 91)

Same wiring: `assets/images/vi/missions/<id>.webp`, 960x540 WebP exported with `export-cover.mjs <original.png> <out.webp> card`. Style B (the text of the top of this file), moods only: an empty place, never a character, never a spoiler of the mission. The subject is the place named by the sources; Jason can skip this lot, the cards work without pictures.

| File | Chapter | Subject (place, from the data) |
|---|---|---|
| `c1-01-prologue.webp` | 1 | empty establishing shot, no person: Hamlet Correctional, then a flashback |
| `c1-02-gone-fishing.webp` | 1 | empty establishing shot, no person: Pelican Valley, Brian's Marina |
| `c1-03-gear-up.webp` | 1 | empty establishing shot, no person: Ammu-Nation, Key Lento |
| `c1-04-just-a-scratch.webp` | 1 | empty establishing shot, no person: Coastal Auto Care, Key Lento |
| `c1-05-lab-fees.webp` | 1 | empty establishing shot, no person: Moonstone Boutique, Key Lento |
| `c1-06-unwanted-attention.webp` | 1 | empty establishing shot, no person: Police impound, Hamlet |
| `c1-07-pipework.webp` | 1 | empty establishing shot, no person: Mandy's house, Key Lento |
| `c1-08-hey-arnold.webp` | 1 | empty establishing shot, no person: Crastenburg Hotel, radar station, docks |
| `c1-09-island-dreams.webp` | 1 | empty establishing shot, no person: Wreck dive off Key Lento |
| `c1-10-feng-shui.webp` | 1 | empty establishing shot, no person: Jason's house |
| `c1-11-coming-home.webp` | 1 | empty establishing shot, no person: Hamlet Correctional, Rusty Anchor |
| `c1-12-buck-me.webp` | 1 | empty establishing shot, no person: Fleeca bank, Key Lento |
| `c1-13-clean-up-after-donnie.webp` | 1 | empty establishing shot, no person: Fishing spot near Hamlet |
| `c1-14-down-to-earth.webp` | 1 | empty establishing shot, no person: Brian's Marina, Bobcat Bay |
| `c1-15-clear-skies.webp` | 1 | empty establishing shot, no person: Southwind airstrips |
| `c1-16-day-release.webp` | 1 | empty establishing shot, no person: Rusty Anchor, yacht, Vice City |
| `c1-17-swamped.webp` | 1 | empty establishing shot, no person: Kingfisher camp, Grassrivers |
| `c1-18-don-gone.webp` | 1 | empty establishing shot, no person: Donnie's trailer, Key Lento |
| `c1-19-recalibration.webp` | 1 | empty establishing shot, no person: Liquor store, Cal's house, fishing spot |
| `c1-20-tourist-trap.webp` | 1 | empty establishing shot, no person: Grassrivers Visitor Center |
| `c1-21-home-sweet-home.webp` | 1 | empty establishing shot, no person: Jason's house, Key Lento |
| `c1-22-discharge-time.webp` | 1 | empty establishing shot, no person: Vice City Hospital |
| `c2-01-what-s-in-the-bag.webp` | 2 | empty establishing shot, no person: Starlet Motel, Port Gellhorn |
| `c2-02-ambulance-chaser.webp` | 2 | empty establishing shot, no person: Barn near Starlet Motel |
| `c2-03-just-moved-in.webp` | 2 | empty establishing shot, no person: Alpha convenience store |
| `c2-04-girls-trip.webp` | 2 | empty establishing shot, no person: Motel, Delights, Dunk's trailer, car wash |
| `c2-05-moses.webp` | 2 | empty establishing shot, no person: Watkins Auto Parts, Port Gellhorn |
| `c2-06-daily-driver.webp` | 2 | empty establishing shot, no person: Old Trader's Union building area |
| `c2-07-slam-dunk.webp` | 2 | empty establishing shot, no person: Docks and a compound |
| `c2-08-breakfast-run.webp` | 2 | empty establishing shot, no person: Three Port Gellhorn businesses (diner, liquor store, thrift store) |
| `c2-09-coffee-break.webp` | 2 | empty establishing shot, no person: Motel kitchen |
| `c2-10-afternoon-delight.webp` | 2 | empty establishing shot, no person: Delights strip club |
| `c2-11-checking-out.webp` | 2 | empty establishing shot, no person: Port Gellhorn |
| `c3-01-welcome-to-vice-city.webp` | 3 | empty establishing shot, no person: Jack of Hearts, Bayside apartment |
| `c3-02-dealer-s-choice.webp` | 3 | empty establishing shot, no person: La Perle, Crosstown, Southside |
| `c3-03-meet-the-heders.webp` | 3 | empty establishing shot, no person: Effluvia rooftop restaurant, dockyard |
| `c3-04-dubious-provenance.webp` | 3 | empty establishing shot, no person: Evelyn Andrews Antiques, Capri, storage unit |
| `c3-05-mami-knows-best.webp` | 3 | empty establishing shot, no person: Hamlet or Peacock Bay |
| `c3-06-south-leonida-real-estate.webp` | 3 | empty establishing shot, no person: Hamlet |
| `c3-07-tyrone.webp` | 3 | empty establishing shot, no person: La Perle |
| `c3-08-here-kitty-kitty.webp` | 3 | empty establishing shot, no person: Charles's apartment, La Perle |
| `c3-09-car-service.webp` | 3 | empty establishing shot, no person: Salton chop shop, Balsero |
| `c3-10-top-billing.webp` | 3 | empty establishing shot, no person: Jack of Hearts, Peewees, house party |
| `c3-11-boobie-time.webp` | 3 | empty establishing shot, no person: Rockridge, club, smoke shop |
| `c3-12-first-impressions.webp` | 3 | empty establishing shot, no person: Waxman Island, Rialto, Redwood Suites |
| `c3-13-caught-slipping.webp` | 3 | empty establishing shot, no person: Bayside, Big House Storage |
| `c3-14-crosstown-traffic.webp` | 3 | empty establishing shot, no person: Stockyard, La Perle, rail and boat |
| `c3-15-credit-check.webp` | 3 | empty establishing shot, no person: Stockyard planning room, Fleeca banks |
| `c3-16-steal-the-zorrusso-for-randy-also-titled-clonin-keys-makin-gs.webp` | 3 | empty establishing shot, no person: Ocean Beach |
| `c3-17-sinfrontera-national-bank.webp` | 3 | empty establishing shot, no person: Downtown Vice City |
| `c3-18-security-expert.webp` | 3 | empty establishing shot, no person: Waning Sands, planning room |
| `c3-19-ride-or-die.webp` | 3 | empty establishing shot, no person: Eris store, speed shop |
| `c3-20-company-property.webp` | 3 | empty establishing shot, no person: Airfield near Hamlet |
| `c3-21-the-missing-link.webp` | 3 | empty establishing shot, no person: Watson Bay, a Vice City site |
| `c3-22-safe-word.webp` | 3 | empty establishing shot, no person: Peacock Estates, a mansion |
| `c3-23-cooties.webp` | 3 | empty establishing shot, no person: Crosstown |
| `c3-24-bricked-up.webp` | 3 | empty establishing shot, no person: Venture Apartments, Rockridge |
| `c3-25-hidden-charges.webp` | 3 | empty establishing shot, no person: Downtown cell towers |
| `c3-26-the-cartel-heist.webp` | 3 | empty establishing shot, no person: Downtown bank, freeway |
| `c4-01-ocean-beach.webp` | 4 | empty establishing shot, no person: Y Hotel, suite 701 |
| `c4-02-another-life.webp` | 4 | empty establishing shot, no person: Lucia's home (flashback) |
| `c4-03-company-cars.webp` | 4 | empty establishing shot, no person: Status Auto Imports, Bayside |
| `c4-04-lawyer-up.webp` | 4 | empty establishing shot, no person: Abe Gonzalez's office |
| `c4-05-party-hard.webp` | 4 | empty establishing shot, no person: Megamundo HQ, helipad |
| `c4-06-heavy-lifting.webp` | 4 | empty establishing shot, no person: Houseboat, Ajax Gym |
| `c4-07-photo-shoot.webp` | 4 | empty establishing shot, no person: Tequesta rooftop |
| `c4-08-making-gainz.webp` | 4 | empty establishing shot, no person: Gym, Stockyard |
| `c4-09-watch-it.webp` | 4 | empty establishing shot, no person: VYB nightclub |
| `c4-10-cash-injections.webp` | 4 | empty establishing shot, no person: Ocean Beach |
| `c4-11-amateur-hour.webp` | 4 | empty establishing shot, no person: Vice City |
| `c4-12-dirty-work.webp` | 4 | empty establishing shot, no person: Vice City |
| `c4-13-too-much-baggage.webp` | 4 | empty establishing shot, no person: Vice City International Airport |
| `c4-14-adventures-in-babysitting.webp` | 4 | empty establishing shot, no person: The Vault nightclub |
| `c4-15-fresh-evidence.webp` | 4 | empty establishing shot, no person: Vice City |
| `c4-16-power-play.webp` | 4 | empty establishing shot, no person: Vice City |
| `c4-17-child-s-play.webp` | 4 | empty establishing shot, no person: Cement factory |
| `c4-18-headliners.webp` | 4 | empty establishing shot, no person: VYB |
| `c4-19-close-surveillance.webp` | 4 | empty establishing shot, no person: Omar's apartment |
| `c4-20-delivery-method.webp` | 4 | empty establishing shot, no person: TSS building |
| `c4-21-team-building.webp` | 4 | empty establishing shot, no person: Underground fight club |
| `c4-22-fully-catered.webp` | 4 | empty establishing shot, no person: Airport |
| `c4-23-vcia-takedown.webp` | 4 | empty establishing shot, no person: Vice City International Airport |
| `c4-24-sunset.webp` | 4 | empty establishing shot, no person: Y Hotel, houseboat |
| `c4-25-starting-from-zero.webp` | 4 | empty establishing shot, no person: Vice City |
| `c5-01-bird-in-the-hand.webp` | 5 | empty establishing shot, no person: Penthouse, coast guard HQ, Mile Zero |
| `c5-02-taking-liberties.webp` | 5 | empty establishing shot, no person: Gallo's spa |
| `c5-03-vc-baby.webp` | 5 | empty establishing shot, no person: Gallo's penthouse |
| `c5-04-doggie-bag.webp` | 5 | empty establishing shot, no person: Cruise ship, coast guard |
| `c5-05-operation-savage-glory.webp` | 5 | empty establishing shot, no person: Rival shipment, coast guard HQ |
| `c5-06-protective-custody.webp` | 5 | empty establishing shot, no person: Vice City |
| `c5-07-the-end-of-the-road.webp` | 5 | empty establishing shot, no person: Gallo's penthouse |
