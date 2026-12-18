---
title: "Risoluzione dei problemi"
parent: "Guida per sviluppatori"
grand_parent: "Luoghi"
nav_order: 5
permalink: "/it/gta-v/places/guide/troubleshooting.html"
description: "When an interior is black, empty, missing a floor, flickering or \"mixed up\", the cause is nearly always one of a short list. This page gives the symptom…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Risoluzione dei problemi

When an interior is black, empty, missing a floor, flickering or "mixed up", the cause is nearly always one of a short list. This page gives the symptom table first, then the checks in the order that finds the cause fastest.

> Only causes we verified in the game data, the FiveM docs or running code are stated as fact. Causes that are plausible but unconfirmed say **likely**. Gaps are marked **not verified yet**.

## Symptom table

| Symptom | Verified or likely cause | Check | Fix |
|---|---|---|---|
| Interior is **black or empty**, no props | Game build too old for that pack | Client `GetGameBuildNumber()` against the pack table (page 1) | Raise `sv_enforceGameBuild` to at least the pack's build, or hide the interior on older builds |
| Same | The IPL was never requested, or was removed by another script | `IsIplActive(name)` in the F8 console | Request it; find who removes it (see "two IPL resources") |
| Same | Interior still streaming | `IsInteriorReady(interior)` is `false` | Wait and retry. DisDev IPL retries every 250 ms for up to 20 s while the player is near |
| Same | You looked up the interior at the wrong coordinate | `GetInteriorAtCoords` returns `0` | Use a point in the middle of a room |
| Same, only after a **game update** | A hardcoded interior id no longer matches | Search your code for numeric ids | Look the id up at runtime (probable cause of the same reports in another loader, DisDev IPL research notes, §2.6 item 1; probable, not proven) |
| Props or furniture **missing**, walls bare | Entity sets not applied, or applied before the interior was ready | `IsInteriorEntitySetActive(interior, set)` | Apply after `IsInteriorReady`, then `RefreshInterior` once |
| **Two styles on top of each other** | An exclusive group left half on | List the active sets of the group | Switch the others off (page 3) |
| **Wrong color** or no tint | Set not active when colored, wrong type passed, or index out of range | The set name is a string; the index is inside the interior's range | Activate, then `SetInteriorEntitySetColor`, then refresh |
| **Hole in the map**, floor missing, buildings half there | The base map fix IPLs are not loaded, or a "remove" IPL was applied without its replacement | Compare with the base fix list of a known loader (`gtav/base.lua`, whose manifest comment says "Base IPLs to fix holes") | Load the pack's fix and LOD IPLs; keep remove and replacement together (page 2) |
| **Double building**, duplicated props, old facade through the new one | The original state's IPLs are still loaded | `IsIplActive` for each IPL of the old state | Remove the old state's IPLs (page 2, "Remove IPLs") |
| Broken LODs near a villa | The "generic" IPL of the villa is still loaded when you are close | Distance to the villa | Remove it within about 200 m, request it back beyond (page 2) |
| **Facade flickers** or hides the interior (The Contract agencies) | A facade model covers the interior and must be culled | You are inside and the facade still draws | `EnableExteriorCullModelThisFrame(model)` and `DisableOcclusionThisFrame()` every frame, only while inside (see below) |
| Flicker after switching a style | **Likely:** `RefreshInterior` called many times, or an old state still loaded | Count your `RefreshInterior` calls | One refresh per batch; remove the old IPL first |
| **Missing textures**, white or untextured props | **Not verified yet:** not enough verified evidence to name one cause. Reports in a loader's tracker concern LODs and textures after new builds (issues 123, 185, 187, 189, 192 of that project, DisDev IPL research notes, §2.7) | Is the pack's `*_lod` / `*_legacy_fixes` IPL present? **Likely** | Load the pack's LOD and fix IPLs; test on the exact build |
| Sign or name screen is **blank** | Render target not registered/linked, movie not loaded, or drawing happens outside the interior | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Follow recipe 5 on page 4 |
| Archetype **DIFFERENT** in DisDev IPL's debug panel | A custom MLO is streamed at the same place (see below) | Panel line `archetype <name> - DIFFERENT (custom MLO?)` | Let one of them own the place; DisDev IPL leaves the interior untouched |
| **Two IPL resources** running | Both load and style the same interiors and undo each other | Server console, resource list | Stop all but one (see below) |
| Works on Legacy, nothing on **Enhanced** | The content is not in the Enhanced build, or a file lives in `stream` | Detect the platform (page 1) | Ship Enhanced-only files in `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype "DIFFERENT": a custom MLO sits on a game interior

A map pack can stream its own interior exactly where a game interior is. Then `GetInteriorAtCoords` returns **their** handle, and applying the game's entity sets to it does nothing useful (or breaks it).

DisDev IPL checks the archetype of the interior it found against the one it expects:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

When the check fails, the resource **leaves that interior untouched** and gives back what it loaded there (`client/apply.lua`: `isOurs`, `markConflict`). If the archetype of an entry is unknown, the check is skipped so there is never a false alarm.

How to see it: DisDev IPL's debug panel (off by default; `setr disdev_ipl_debug true` in `server.cfg`, then the `/ipldebug` command, which needs the ACE `command.ipldebug`) prints the id, archetype, hash, active sets and build, and appends `DIFFERENT (custom MLO?)` when the archetype is not the expected one.

To do the same in your own script, write down the archetype hash of the game interior once (print `GetInteriorLocationAndNamehash` inside it on an unmodified server) and compare at runtime. You can also skip an interior by id with `Config.Disabled` in DisDev IPL.

Typical stacks where this happens: a police station, car dealer or hospital MLO replacing the base game's one. A loader's tracker has many such reports (DisDev IPL research notes, §2.7, "Conflits avec des MLO").

## Two IPL resources at once

Two resources that both request and remove IPLs and switch entity sets for the same interiors undo each other's work, in an order that depends on start timing: results change from one restart to the next.

- DisDev IPL checks, at start and when any resource starts, for these exact resource names: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, and prints a warning `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). It does **not** stop them, and a renamed folder is not detected. Only the name `bob74_ipl` has been verified as a resource; the other names are recorded from community lists and still need a recheck (DisDev IPL research notes, §2.8).
- **Do:** run exactly one IPL loader. Remove the other from `server.cfg` (`ensure`) and restart.
- A resource that **depends** on the other loader (one in the list is described as an extension of `bob74_ipl`) cannot simply be stopped; read its own notes first.
- Not an IPL loader, but related: any script that calls `RemoveIpl` for names you also request.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) tells you whether another resource is running (`started`, `starting`).

## Build too old

On a client with an older build, an interior of a newer pack may not exist at all. DisDev IPL compares the interior's `minBuild` with the build (client: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) and:

- does nothing for that interior (no half-loaded state, no Lua error);
- reports once on the server console: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- lists it as unavailable with the reason `needs_build` (`ListInteriors` and `GetInterior` return it).

Fix: set `sv_enforceGameBuild <build>` in `server.cfg` (startup only, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) and restart.

## Facade culling (The Contract agencies and similar)

When a facade model covers an interior, tell the renderer, every frame, while the player is inside:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Run that in a thread that exists **only while the player is inside** that interior (page 4, recipe 3). DisDev IPL uses a `exteriorCull:<model>` tag per catalogue entry for this. Another loader runs the same loop with `Wait(0)` for as long as the player is in the place, which is the part to avoid.

> **Not verified yet:** the facade model names per agency are in DisDev IPL's `data/mpsecurity.json`; we did not list them here because they are only valid for that DLC.

## Quick diagnostic order

1. Is the build high enough? (client `GetGameBuildNumber()`)
2. Is the IPL active? (`IsIplActive`)
3. Do you get an interior? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Is it the right interior? (`GetInteriorLocationAndNamehash`, compare the hash)
5. Are the sets on? (`IsInteriorEntitySetActive`)
6. Is another resource changing it? (resource list; one loader only)

## Common mistakes

- **Debugging the sets before checking that the interior is the right one.**
- **Assuming the problem is the same on every client.** Legacy and Enhanced clients, and clients on different builds, can differ.
- **"Fixing" a conflict by loading everything twice.** Stop one of the two resources instead.
- **Silencing the error instead of checking the build.** A missing pack is a configuration fact, not a bug in the script.
- **Leaving the debug tool on** in production; DisDev IPL's is off by default and costs nothing when off.

## Sources

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- DisDev IPL source: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- DisDev IPL design notes (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, read only): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`

<small>Le descrizioni tecniche sono in inglese.</small>
