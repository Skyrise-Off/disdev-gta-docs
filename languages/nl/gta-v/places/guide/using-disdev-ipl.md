---
title: "DisDev IPL gebruiken"
parent: "Ontwikkelaarsgids"
grand_parent: "Locaties"
nav_order: 7
permalink: "/nl/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL is a standalone resource (no framework, no dependency) that loads GTA V and GTA Online interiors and map states from a catalogue, synchronises…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# DisDev IPL gebruiken

DisDev IPL is a standalone resource (no framework, no dependency) that loads GTA V and GTA Online interiors and map states from a catalogue, synchronises style choices from the server, and exposes a small set of exports. If you would rather not write the loading, ordering, conflict detection and sync described in pages 2 to 6 yourself, you can ask it to do the work. It is MIT licensed.

This page is a quick reference. The full interior list and each interior's styles and coordinates are in the DisDev IPL repository documentation.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

It ships no game file: every IPL, interior and entity set is loaded by name from the player's own game. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.

## Install

1. Put the `disdev-ipl` folder in `resources`.
2. Add `ensure disdev-ipl` to `server.cfg`, **after stopping any other IPL loader** (page 5).
3. Start the server. The console prints one line, for example `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Nothing else is required. The optional `config.lua` has the groups to load (`world`, `online`, `northyankton`, `cayoperico`), per-interior choices, a list of interiors never touched, persistence and signs. A server console command, `ipl`, changes styles for everyone and keeps them after a restart (ACE `command.ipl`).

## Interior ids

Interiors are addressed by a string id from the catalogue, such as `executive.office.arcadius` or `biker.clubhouse.1`. List them from code:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Server exports

| Export | Returns |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, or `false, reason, detail` |
| `GetStyle(id)` | effective choices, or `nil, reason` |
| `ResetStyle(id)` | `true`, or `false, reason` |
| `SetEnabled(id, state)` | `true`, or `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, or `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, or `false, reason, detail` (nil `choices` clears the view) |
| `ListInteriors(filter?)` | list of `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | catalogue entry plus current state, or `nil, reason` |

`choices` accepts the fields `style`, `tint`, `tints`, `variants`, `options` and `sign` (any other field is refused). `options` is `{ name = boolean }` using the option names of the interior's catalogue entry (for the Arcadius office: `chairs`, `booze`, `cash_01` to `cash_24`, `swag_art`...). `sign` is plain text on interiors that have a sign. `opts.persist = false` keeps a change out of the saved state.

Reasons returned on failure: `unknown_interior`, `invalid_choice`, `needs_build` (the detail is the build needed), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Behavior to know:

- Every call is validated; an invalid one changes nothing.
- A call made before the resource is ready is queued and returns `true, 'queued'` (the queue is bounded).
- The local server event `disdev-ipl:ready` fires when the state is ready, after each start of the resource.
- A call that changes nothing is ignored; real changes are published at most once every 250 ms.
- **If a player can trigger one of your calls** (a button, a menu), limit it on your side, for example one call per player every few seconds. Each real change reaches every player.
- A sign text is plain text: `~`, `<` and `>` (game formatting codes) are refused.

## Client exports

Local to the player.

| Export | Role |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Local preview, removed when the player leaves the interior (at most 32 at once) |
| `GetActive(id)` | Effective choices on this client, or `nil, reason` |
| `IsReady(id)` | `true` once the interior is loaded and set |
| `OnReady(id, cb)` | Calls `cb(interiorHandle)` once, when the interior is loaded and set |
| `GetInteriorAt(coords)` | Catalogue id of the managed interior at these coordinates, or `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Any IPL of the game by name, with the build check when the build is known |
| `ListInteriors(filter?)` / `GetInterior(id)` | As on the server, availability checked against this client's game |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

The local client event `disdev-ipl:applied` (`id`, `choices`) fires on entry and after each real change, so scripts that place objects do not redo them for nothing.

## When to use it, and when not to

Use it if you need styled, synchronised interiors without writing the loading logic. Write your own if you only need one IPL on one build and want zero extra dependency: pages 2 and 3 are enough. In both cases, run **one** IPL loader (page 5).

## Common mistakes

- **Running DisDev IPL together with another IPL loader.** It warns but does not stop the other one.
- **Calling `SetStyle` in a loop** or from a client-triggered event with no limit on your side.
- **Placing props before `OnReady`** (the interior may not be loaded yet).
- **Assuming the interior exists on every build.** Check `available` / `reason` from `ListInteriors` or `GetInterior`.
- **Hardcoding ids from another loader.** Use the catalogue ids.

## Sources

DisDev IPL source: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.

<small>Technische beschrijvingen zijn in het Engels.</small>
