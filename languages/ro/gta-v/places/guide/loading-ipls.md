---
title: "Încărcarea și eliminarea IPL-urilor"
parent: "Ghid pentru dezvoltatori"
grand_parent: "Locuri"
nav_order: 2
permalink: "/ro/gta-v/places/guide/loading-ipls.html"
description: "An IPL is loaded by name, from the client, with three natives. The hard part is not the calls: it is knowing which IPLs go together, which ones you must…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Încărcarea și eliminarea IPL-urilor

An IPL is loaded by name, from the client, with three natives. The hard part is not the calls: it is knowing which IPLs go together, which ones you must remove, and how to keep several scripts from undoing each other. This page covers the natives, ordering, the "remove" IPLs that stop old buildings from showing through, and what the game's own scripts tell us.

## The three natives

| Native | Signature | Side | File |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

The side (client only) comes from the DisDev IPL research table of natives, checked against the native database (DisDev IPL design notes, §5; the native database). The pages in `natives-gta` give only the names and one example, so the behaviour below is what running loaders do.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

The IPL name above is the "rich" style of the Arcadius office in DisDev IPL's `data/mpexecutive.json`.

Things the natives do **not** do for you:

- The IPL list is not in the docs: you get names from data dumps. DisDev IPL ships 895 addressable IPL names (DisDev IPL design notes, §7.6) in its catalogue.
- The IPL only exists if the player's game has the DLC. On an older build the request does nothing useful, so gate it by build (page 1).
- Both loaders we read call `RequestIpl` for every needed IPL when the client starts, and let the game stream it by distance. DisDev IPL's comment: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Ordering and dependencies

The natives take one name at a time and have no ordering guarantee between interior placement and facade. What the code we read does:

1. **Request every IPL of the wanted state in one pass** (a table of names), then let the game stream. No `Wait` between calls was needed by either loader.
2. **Request a state, then touch the interior.** Entity sets and tints can only be set on an interior that exists and is ready. Check `IsInteriorReady(interior)` before applying them (page 3).
3. **Remove first, then request the replacement** when two states exclude each other (see below), so the old placement is never visible with the new one.

> **Not verified yet:** no source we have says whether `RequestIpl` followed immediately by an interior native in the same frame can fail. Both loaders avoid it by waiting for `IsInteriorReady`. Do the same.

### Statelessness: track what you loaded

`IsIplActive` is cheap, and the common helper is:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

This is the helper of the loader used by most servers (`lib/common.lua`, function `EnableIpl`). DisDev IPL keeps its own table of what it requested and calls `RemoveIpl` only for names it requested, plus the explicit "remove" lists described next. Reason: if two resources share the world, "remove everything that looks like mine" breaks the other one.

> **Not verified yet:** whether repeated `RequestIpl` calls for an already loaded IPL are harmless is not documented. Avoid them.

## Remove IPLs: old buildings, duplicates and holes

Some map updates replace a building. The new state is one IPL and the old state is other IPLs that must be **removed**, or you get overlapping geometry (duplicates), flickering, or the old interior visible through the new one.

A verified example from the DisDev catalogue (`data/basegame.json`, entry `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Meaning: request the "remove" placement and take away the two construction-site IPLs. A larger one (`data/mp2025_02.json`, entry `mansions.villa.vinewood`) requests the new villa and its LODs, and removes the original mansion, original props, original railings, shutters and original roads:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

The rules DisDev IPL applies (`client/apply.lua`, `Apply.iplPlan` and `Apply.syncIpls`):

- an IPL wanted by any active state is never removed by another (wanted wins);
- an IPL listed in `remove` is removed only while its interior is active, and **requested back** when the interior is switched off;
- IPLs of the other exclusive states of the same place are removed if loaded (`exclusiveWith`), so a place never has two states at once.

### The "generic" IPL swap (LOD holes)

Some villas have a "generic" IPL that must be removed while the player is close, otherwise LODs break. A loader removes it when the player is within 200 m and requests it back beyond that. This is a hand-written rule (`client/specials.lua`, tag `mansionGenericSwap`; the other loader has the same rule in `lib/observers/mansionCullHandler.lua`, polling every 1000 ms). It is checked only on a slow tick, not every frame.

## What the game's own scripts do

We read decompiled game scripts only for facts (no code is copied). Verified facts relevant to loading:

- The game scripts that run interiors (for example `am_mp_biker_warehouse` for biker labs) switch **entity sets** on the interior and add room timecycles; the cannabis plant stages are **cumulative** (stage 1, then 1 and 2, then 1 to 3) (DisDev IPL design notes, §6.1, from the FiveM documentation).
- The game draws the organisation and club names with scaleform movies on render targets (page 4), in scripts such as `am_mp_property_int` (`client/signage.lua` header).

> **Not verified yet:** which IPLs the freemode script requests or removes at session start, and in what order. We did not extract that list from the decompiled scripts (the files are very large; see DisDev IPL research notes, §1 "Limite de cette session"). Do not rely on a claim about it until it is read.

## Common mistakes

- **Two resources loading the same IPLs** (a classic loader plus your own). They fight: one removes what the other requests. Run one IPL resource (page 5).
- **Removing an IPL you did not request**, which breaks another resource or the map's own fix IPLs.
- **Forgetting the remove list of a replacement**, then seeing a double building or the original facade through the new one.
- **Requesting an IPL on a build that lacks it**, then debugging an "empty" interior (page 5).
- **Not giving an exclusive state back**: switching an office style by only requesting the new IPL leaves the old one loaded. Remove the old style's IPL first.
- **Loading everything for every player**, including far scenes (North Yankton, the Cayo Perico island). DisDev IPL keeps those off by default (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Sources

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- DisDev IPL design notes, DisDev IPL design notes
- DisDev IPL source: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, the DisDev IPL catalogue format
- `bob74_ipl` (MIT, read only): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- the FiveM documentation

<small>Descrierile tehnice sunt în engleză.</small>
