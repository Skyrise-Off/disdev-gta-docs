---
title: "Conceitos"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 1
permalink: "/pt-br/gta-v/places/guide/concepts.html"
description: "You will meet six words in every IPL or interior thread: IPL, interior, entity set, MLO, ytyp and archetype. Mixing them up is the first cause of \"it works…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Conceitos

You will meet six words in every IPL or interior thread: IPL, interior, entity set, MLO, ytyp and archetype. Mixing them up is the first cause of "it works on my server but not on yours". This page gives each word one precise meaning, shows how they connect, and ends with the game build rules that decide whether an interior exists at all.

> Verified facts only. Anything we could not confirm in the game data, the FiveM docs or running code is marked **not verified yet**.

## The vocabulary

| Word | What it is | How you touch it from Lua |
|---|---|---|
| **IPL** | A named map file the game streams in. Loading it adds (or, for "remove" IPLs, takes away) map content: an interior placement, a facade, props, a LOD fix. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (client) |
| **Interior** | A runtime object the game builds from a map interior definition. You refer to it with an integer **interior id** (a handle). `0` means "none / outside". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (client) |
| **Room** | A subdivision of an interior (living room, bathroom). Rooms have an index and a name hash inside one interior. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | A named group of props, walls or furniture that belongs to one interior and can be switched on or off at runtime (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | "Map LOcation" interior: the file format of an interior that has rooms, portals and its own collision. Rockstar's interiors are MLOs; so are the ones you buy from map makers. | You do not call it; you stream it (resource `stream/` folder) |
| **ytyp / archetype** | A `.ytyp` file declares **archetypes**: the definitions (name, model, flags) the game uses to build map objects, an MLO included. A map placement (`.ymap`, or an IPL) then points at an archetype by name. | `GetInteriorLocationAndNamehash` returns the archetype name hash of an interior |

The FiveM asset manual describes the same ytyp and archetype relationship from the map maker side: a ytyp is created in the tool, archetypes are added to it, and placed entities choose an archetype by name ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### How they connect

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

The pairing "IPL name + archetype name" above comes from the DisDev IPL catalogue entry `biker.clubhouse.1` (`mpbiker.json`: `ipls.base` and `archetype`), which was checked against the game. The IPL list data also carries the MLO name of each placement IPL (DisDev IPL design notes, §1, source D1).

## Interior id versus room

The **interior id** identifies the whole interior. A **room** only exists relative to an interior:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Adapted from the example in [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) and `GetInteriorRoomName.md`.)

Rooms matter for room-level effects such as a timecycle modifier: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` then `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Never hardcode an interior id.** The DisDev IPL research read the code of the most used loader and found ids written as literals (`interiorId = 246273`). The ids depend on the build and on load order, and the loader's issue tracker has reports of broken interiors after new game builds (issues 183 and 186 of that project). The probable cause is those literals (DisDev IPL design notes, §2.6 item 1 and §2.7; "probable", not proven). Look the id up at runtime with `GetInteriorAtCoords(x, y, z)` and a coordinate that is inside the interior (see page 3).

## Why some interiors exist without any IPL

Not every interior is switched on by an IPL. Two cases are verified:

1. **Interiors that are part of the base map.** The three protagonists' homes, the garage of the first one, and others have no IPL to request. In the DisDev catalogue they are entries with an empty IPL list (`"ipls": { "base": [], "byStyle": {} }`) and only an archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) in `data/basegame.json`. They exist as soon as the world streams in; the entity sets inside them can still be switched.
2. **Interiors added by a custom MLO resource.** A map resource that streams a `.ytyp` and `.ymap` creates its interior without any IPL (it is not in the game's IPL list). See page 5 for what happens when such an MLO sits where a game interior would be.

Conversely, a catalogue entry can have **no entity set at all** and be only IPLs (a facade, a sign, a map fix). The DisDev code handles it by not asking for an interior handle in that case.

> **Not verified yet:** the exact internal rule that decides when the game instantiates an interior from a placement (distance, streaming priority). Not documented in our sources; observed behaviour is on page 2.

## Build requirements: `minBuild`, Legacy and Enhanced

Each DLC adds interiors. A FiveM server picks the game build the clients run with `sv_enforceGameBuild`, and "every build includes all content and changes from the builds before" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). So an interior introduced by a pack needs **at least** that pack's build:

| `sv_enforceGameBuild` | Pack | Marketing name |
|---|---|---|
| 1 | base | Base game without any DLC |
| 1604 | mpchristmas2018 | Arena War (and every pack before) |
| 2060 | mpsum | Summer Special (casino and casino heist content included) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (no name in the FiveM table) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Source: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` also lists 3323 and 3788 among possible FiveM values ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)) but they are not `sv_enforceGameBuild` choices in that table. The value 3717, seen in some data dumps and in a loader's manifest comment, is not a server option (DisDev IPL design notes, §3).

How to read the build in a script:

| Side | Call | Result |
|---|---|---|
| Client | `GetGameBuildNumber()` | The running build. Compare with `>=`: internal builds higher than the public ones exist (DisDev IPL research notes, §3). |
| Server | `GetGameBuildNumber()` | Always `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Read the convar instead: `GetConvarInt('sv_enforceGameBuild', 0)`, where `0` or unset means FiveM's default build (1604 in DisDev IPL's `shared/build.lua`). |

`GetConvarInt` is documented in [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy versus Enhanced

FiveM for GTA V Enhanced supports only the latest build (The Kortz Center Heist at the time of writing); that build is loaded by default, and `sv_enforceGameBuild 1` loads the base game without DLC. Older builds in the table apply to Legacy only ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

For interiors this means: on Enhanced, every interior of the latest build is available, and a resource can ship Enhanced-only streamed files in a `stream_enhanced` folder that replaces `stream` on Enhanced clients (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**There is no official "is this client Enhanced?" native in our sources.** DisDev IPL detects it on the client by asking whether a model that exists only in the Enhanced pack is in the game data:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` is documented in [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). The server cannot see client game files, so it assumes Legacy and lets each client skip what it cannot show.

> **Not verified yet:** confirm with a real Enhanced client that `s95` is still the best probe on the latest build; DisDev IPL has not yet reported an Enhanced-only interior (DisDev IPL research notes, §4).

## Common mistakes

- **Treating "interior" and "IPL" as the same thing.** An IPL can be only a facade or a fix; an interior can exist with no IPL.
- **Hardcoding an interior id** copied from a coordinates list or another script. Look it up from coordinates at runtime.
- **Asking for a DLC interior on a build that does not have it.** Check the build first. `GetInteriorAtCoords` returns `0` when there is no interior at the coordinates ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); always test for `0` before using the handle.
- **Calling `GetGameBuildNumber()` on the server** and concluding "build 0".
- **Comparing the build with `==`.** Use `>=`.
- **Assuming a custom MLO and the game interior can share a place.** They cannot; see page 5.

## Sources

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- DisDev IPL source (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) and DisDev IPL design notes

<small>As descrições técnicas estão em inglês.</small>
