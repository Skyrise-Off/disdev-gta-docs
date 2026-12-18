---
title: "Entity sets, tonalidades e estilos"
parent: "Guia do desenvolvedor"
grand_parent: "Lugares"
nav_order: 3
permalink: "/pt-br/gta-v/places/guide/entity-sets-and-styles.html"
description: "Once an interior exists, its look is mostly a list of entity sets that you switch on and off, plus a tint for some of them. This page covers finding the…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sets, tonalidades e estilos

Once an interior exists, its look is mostly a list of **entity sets** that you switch on and off, plus a **tint** for some of them. This page covers finding the interior handle, switching sets, coloring them, when `RefreshInterior` is needed, and the numbered-set pattern (`cash_set_01` to `cash_set_24`).

## Find the interior handle

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Signature | Notes | File |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Use a point **inside** the interior. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Same, but you pass the interior type name. The doc notes `GetInteriorAtCoords` returns the same result without the type. Use it only to target one specific archetype at a shared place. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0` when the entity is outside. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Guard against stale handles. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | The interior is loaded enough to be changed. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Position and archetype name hash; use it to check which interior you got (page 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Notes from running code:

- In Lua the last native returns two values: `local _, hash = GetInteriorLocationAndNamehash(interior)` (DisDev IPL `client/apply.lua`).
- `GetInteriorAtCoords` can return `0` while the interior is still streaming. DisDev IPL's watcher simply tries again every 250 ms while the player is near, for at most 20 s, then goes back to its idle tick (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Pick a coordinate **in the middle of a room**, not on a wall or at the door. DisDev's catalogue uses "a point inside the interior" for every entry (DisDev IPL research notes, §7).

> **Not verified yet:** the natives pages above say nothing about the semantics of the `interiorType` string. The doc comment lists examples (`"V_Michael"`, `"V_Franklins"`...) but the DisDev IPL code avoids the native and uses `GetInteriorAtCoords` plus an archetype check.

## Switch entity sets

| Native | Signature | File |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

All client side. Set names are plain strings that belong to one interior (`walls_01`, `furnishings_02`, `cash_set_03`). Names are not shared between interiors; the same name can exist in several.

```lua
local function setActive(interior, set, on)
    local active = IsInteriorEntitySetActive(interior, set)
    if on and not active then
        ActivateInteriorEntitySet(interior, set)
    elseif not on and active then
        DeactivateInteriorEntitySet(interior, set)
    end
end

setActive(interior, 'walls_02', true)
setActive(interior, 'walls_01', false)
RefreshInterior(interior)         -- once, after the batch
```

Why check `IsInteriorEntitySetActive` first: it makes your code **idempotent**. Applying the same state twice then costs no change and, more importantly, lets you decide whether a refresh is needed at all.

### Styles are usually "exclusive groups"

A "style" of an interior (brick or plain walls, three furnishing packs) is, in practice, a group of entity sets of which **one** must be on. Always switch the others off:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Skipping the "off" half is the most common reason for two wall styles drawn on top of each other.

## Tints

Some entity sets accept a color index.

| Native | Signature | File |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

The docs file is named after the older native name (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). The same native appears in the native database under the name `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (the native database); the DisDev IPL research records it as introduced in FiveM build 877 under that name, and notes that the citizenfx native documentation still lists the `_COLOR` name (DisDev IPL research notes, §5). **In Lua, both loaders we read call `SetInteriorEntitySetColor`** and it works. If your linter or editor knows only `SetInteriorEntitySetTintIndex`, the signature is the same.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

What to remember:

- The color index is an **interior-specific palette index**, not an RGB value. The valid range depends on the interior: DisDev IPL stores a `max` per entry (3 for the Vinewood villa in `data/mp2025_02.json`, 9 for the biker clubhouse walls).
- **Activate the set, then color it.** Both loaders we read do it in that order. Whether coloring an inactive set sticks is not documented (**not verified yet**; DisDev IPL's own research flags "to verify in game" for the villa styles).
- **There is no native that reads the tint back.** Keep the value you set in your own table (DisDev IPL research notes, §5).
- Passing the wrong type is silent: one loader passed a boolean where the set name belongs, and the tint was never applied (DisDev IPL research notes, §2.6 item 2).

## When is `RefreshInterior` needed?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) has no description. What the code we read does, consistently:

- After **a batch** of activations, deactivations and color changes, call it **once** for the interior.
- After `SetInteriorRoomTimecycle`, call it too ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) shows it in its example).
- Do not call it when nothing changed. DisDev IPL compares the target state with what is active and calls `RefreshInterior` only if something changed (`client/apply.lua`, `Apply.interior`).
- Do not call it every frame or in a loop of single changes.

> **Not verified yet:** the exact mechanism (what the refresh rebuilds) and its cost. A DisDev research note flags the visual cost of `RefreshInterior` as unmeasured: removing and restoring a large set might make the interior flicker (the FiveM documentation, "to verify in game"). If you animate a decor, prefer spawning small movable objects instead of toggling a large entity set.

## Numbered sets: the `cash_set_01` to `cash_set_24` pattern

Several interiors expose a family of sets that differ only by a number. The CEO offices have `cash_set_01` to `cash_set_24`; the "swag" props come in three fill levels (`swag_art`, `swag_art2`, `swag_art3`). Generate the names, never type them:

```lua
local function cashSet(n) return ('cash_set_%02d'):format(n) end   -- cash_set_01 .. cash_set_24

--- Show "level" cash piles; everything above is hidden.
local function setCashLevel(interior, level)
    for n = 1, 24 do
        setActive(interior, cashSet(n), n <= level)
    end
    RefreshInterior(interior)
end
```

Whether the cash sets are **cumulative** (set 03 contains sets 01 and 02) or each a separate pile is **not confirmed** in our sources (DisDev IPL models each as an independent option and says the per-level logic needs the game scripts to confirm: **not verified yet**). The code above treats `n <= level` as "show piles up to level", which is a display choice, not a claim about the game.

Where cumulative behavior **is** verified:

- Biker clubhouse stashes: three levels, cumulative: level 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, variant `stash_meth`; the FiveM documentation, §3).
- Cannabis farm plant stages: stage 1, then 1 and 2, then 1 to 3 (DisDev IPL research notes, §6.1).
- Cocaine lab: the game turns on `table_equipment` **and** `table_equipment_upgrade` together for the upgraded lab; another loader replaces one with the other (DisDev IPL research notes, §6.1).

## Room timecycles (optional)

To tint the light of one room (DisDev IPL does it for some labs):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

All three are in natives. Check names of timecycle modifiers in the game data before using them (the game data).

## Common mistakes

- **Using a coordinate on the street** next to the interior: `GetInteriorAtCoords` returns `0`.
- **Applying sets before `IsInteriorReady`.** Both loaders we read wait for a valid, ready handle first; the effect of calling too early is not documented (**not verified yet**), so do not rely on it.
- **Not turning the other members of an exclusive group off**, producing two styles at once.
- **Typing 24 set names by hand** and misspelling one. Generate them.
- **One `RefreshInterior` per set**: batch, then refresh once.
- **Re-applying everything every time** the player moves. Apply the **difference** and only when something changed.
- **Applying sets to an interior you do not own** (a custom MLO at the same place): check the archetype first (page 5).
- **Expecting the state to persist.** Entity sets are runtime state on the client. DisDev IPL forgets what it applied when the player leaves, "the game may unload it", and applies again on return (`client/apply.lua`, `Apply.forget`). Do the same (page 6).

## Sources

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- the native database
- DisDev IPL source: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- DisDev IPL design notes, `bob74_ipl` (MIT, read only): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`

<small>As descrições técnicas estão em inglês.</small>
