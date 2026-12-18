---
title: "Rendimiento y buenas prácticas"
parent: "Guía del desarrollador"
grand_parent: "Lugares"
nav_order: 6
permalink: "/es/gta-v/places/guide/performance.html"
description: "An interior script should cost nothing when nobody is near an interior, little when someone is, and leave the world as it found it when it stops. This page…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Rendimiento y buenas prácticas

An interior script should cost nothing when nobody is near an interior, little when someone is, and leave the world as it found it when it stops. This page lists the rules, each with the code pattern that follows it.

> Numbers below come from DisDev IPL's own design targets and an offline benchmark of its watcher tick, not from a published in-game measurement. The in-game `resmon` figures are still to be taken (**not verified yet**, listed in DisDev IPL design notes). Use `resmon` on your own server to confirm.

## The rules

### 1. Zero cost when idle

The default state of an interior script is asleep. A loop that wakes every frame to ask "am I near something?" is the usual cause of a costly resource.

- **No `Wait(0)` unless something is drawn that frame.** Drawing a sign, culling a facade and similar per-frame natives are legitimate; position checks are not.
- **Sleep long when far.** DisDev IPL sleeps 1500 ms when no interior is within the 9 grid cells (256 m each) around the player, and reads only those cells (`client/watcher.lua`). An offline benchmark of that tick measured about 0.006 ms per tick, i.e. about 0.00 ms in `resmon` (`AUDIT-PERF.md`).
- **Sleep shorter only while something is loading**: 250 ms near an interior the game has not finished loading, for at most 20 s, then back to idle.
- **No loop at all when nothing is configured.** A sign thread starts only if a sign text is set; the culling thread exists only for entries that need it.

### 2. Per-frame work only when inside

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Without that check a loop gated only by distance keeps drawing while the player stands in the street within the radius (page 4, recipe 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Apply the difference, refresh once

- Compare the target state with `IsInteriorEntitySetActive` and change only what differs (page 3).
- One `RefreshInterior(interior)` per batch, and none when nothing changed.
- Group server writes: one state bag write per tick or per 250 ms at most, however many changes happened (page 4, recipe 2).
- A call that changes nothing should return immediately and publish nothing (DisDev IPL's API ignores a call that changes nothing; README).

### 4. Do not load what the player cannot see

- Keep far scenes off by default (North Yankton, the Cayo Perico island: `northyankton = false`, `cayoperico = false` in `config.lua`).
- Ask for entity sets, tints and timecycles **only when the player is near** (the IPLs themselves are requested early and streamed by the game by distance; sets are applied on approach). This is the design of `client/watcher.lua` and `client/apply.lua`.
- Skip interiors the build cannot show (page 1). Never ask for a missing pack.

### 5. Unload and give things back

Everything you register must be given back on exit or on resource stop.

| You took | Give back with |
|---|---|
| A render target | `ReleaseNamedRendertarget(name)`, only if you registered it, and when its last user stops (page 4) |
| A scaleform movie | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| A model you requested | `SetModelAsNoLongerNeeded(hash)` |
| An object you created | `DeleteObject` / delete in `onResourceStop` |
| An IPL you removed (an "old state") | `RequestIpl(name)` again when your state is switched off (`client/apply.lua`: `removedIpls`) |
| An IPL you requested | `RemoveIpl(name)` when it is no longer wanted, and only names you requested |
| A thread | A `stop` flag the thread reads; set it on exit |
| A world flag set for a place | The inverse flag (DisDev IPL's island and prologue minimap are enabled only while the player is near and switched off afterwards, `client/specials.lua`) |

On resource stop, undo your changes (`onResourceStop`): DisDev IPL stops its signs and gives back what it changed (`Watcher.stop`, `Signage.stopAll`).

> **Not verified yet:** whether the game itself unloads and reloads an interior when the player leaves is not documented in our sources. DisDev IPL assumes it may ("the game may unload it") and re-applies on return. Do the same, and do not cache entity set state across a visit.

### 6. Persistence

The **server** owns the chosen state, the **client** only displays it.

- Store the choice server side: DisDev IPL uses the resource key-value store, one key per changed interior, bounded in size (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). No SQL needed for a small state; use your database if the state belongs to a player or a property.
- Validate what you read back: unknown ids and invalid values are ignored, bad keys deleted (`Persist.readAll`).
- Do **not** save on every change in a burst. Debounce, or save only keys that differ from the default.
- A client never decides the saved state.

### 7. Be a good neighbour

- **One IPL loader per server** (page 5).
- **Do not touch IPLs you did not request.** Track your own set.
- **No game files in your resource.** DisDev IPL ships no Rockstar file: IPLs, interiors and entity sets are loaded by name from the player's own game.
- **Do not make tests part of the shipped client**; keep the debug tool off by default and costless when off (DisDev IPL: no thread runs when `disdev_ipl_debug` is off).
- **Document each name you use** (IPL, set, archetype) with the build it needs, so the next developer does not guess.

## Measuring

- `resmon true` in the F8 console opens the resource monitor (usage `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); it needs the client in developer mode). Look at the CPU column of your resource standing in the street, at the door, and inside.
- Test a burst (40 style changes in a row) to see what the changes cost, not just the steady state. This is the plan DisDev IPL's performance audit prescribes.

> **Not verified yet:** the audit plan also uses the `profiler` command for a function-level view. That command is not in our local FiveM docs, so it is not described here; check the official docs before adding it.

## Common mistakes

- **`Wait(0)` to detect position.** Poll slowly and gate per-frame work.
- **Checking every interior of the catalogue each tick** instead of the cells around the player.
- **A refresh per set** instead of per batch.
- **Reloading the full state every time the player moves.** Apply the difference.
- **Leaking a render target, a movie, a model or a thread** when the player leaves or the resource stops.
- **Removing IPLs you did not request** to "clean up".
- **Writing the saved state from the client** or saving on every keystroke.
- **Persisting runtime-only values** (handles, thread ids). Persist names and choices only.

## Sources

- DisDev IPL source: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- DisDev IPL design notes, DisDev IPL design notes (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)

<small>Las descripciones técnicas están en inglés.</small>
