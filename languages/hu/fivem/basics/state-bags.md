---
title: "State bags"
parent: "FiveM alapok"
grand_parent: "FiveM"
nav_order: 3
permalink: "/hu/fivem/basics/state-bags.html"
description: "A state bagek kulcs-érték párok, amelyek egy entitáshoz, egy játékoshoz vagy az egész szerverhez kapcsolódnak, és a OneSync szinkronizálja őket. A…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

A state bagek kulcs-érték párok, amelyek egy entitáshoz, egy játékoshoz vagy az egész szerverhez kapcsolódnak, és a OneSync szinkronizálja őket. A megosztott állapotnál kiváltják az eseménysorozatokat.

| Bag | Kód | Ki írhatja (alapértelmezés) |
|---|---|---|
| Entitás | `Entity(vehicle).state.fuel` | a szerver és az entitás tulajdonosa |
| Játékos | `Player(source).state.job` (szerver), `LocalPlayer.state.job` (kliens) | a szerver és az adott játékos |
| Globális | `GlobalState.weather` | csak a szerver |

- A szerver által beállított állapot replikálódik; a kliens által beállított nem, hacsak nem a `state:set(key, value, true)` hívást használja.
- Csak a legfelső szintű kulcs replikálódik: az `state.x.y = 1` nem kerül elküldésre. Használj lapos kulcsokat, például `state['x:y']`.
- A `setr sv_stateBagStrictMode true` (szerver 12739+) csak a szervernek engedi az írást. Soha ne bízz meg olyan értékben, amelyet egy kliens írhatott: a jogosultságokat a szerver memóriájában ellenőrizd.

## Példa

```lua
-- server: the value is replicated to every client
Entity(vehicle).state:set('locked', true, true)

-- client: react to the change
AddStateBagChangeHandler('locked', nil, function(bagName, key, value)
  local entity = GetEntityFromStateBagName(bagName)
  if entity == 0 then return end
  -- the old value is still in the bag here; the handler cannot refuse the change
end)
```

<small>Források: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Megtekintve: 2026-12-13.</small>
