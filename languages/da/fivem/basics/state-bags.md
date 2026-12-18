---
title: "State bags"
parent: "Grundlæggende FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/da/fivem/basics/state-bags.html"
description: "State bags er nøgle/værdi-par knyttet til en entity, en spiller eller hele serveren og synkroniseret af OneSync. De erstatter byger af events til delt tilstand."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bags er nøgle/værdi-par knyttet til en entity, en spiller eller hele serveren og synkroniseret af OneSync. De erstatter byger af events til delt tilstand.

| Bag | Kode | Hvem kan skrive (standard) |
|---|---|---|
| Entity | `Entity(vehicle).state.fuel` | serveren og entityens ejer |
| Spiller | `Player(source).state.job` (server), `LocalPlayer.state.job` (client) | serveren og den spiller |
| Global | `GlobalState.weather` | kun serveren |

- Tilstand sat af serveren replikeres; tilstand sat af en client replikeres ikke, medmindre den bruger `state:set(key, value, true)`.
- Kun nøglen på øverste niveau replikeres: `state.x.y = 1` sendes ikke. Brug flade nøgler som `state['x:y']`.
- `setr sv_stateBagStrictMode true` (server 12739+) lader kun serveren skrive. Stol aldrig på en værdi, en client kunne have skrevet: kontrollér rettigheder i serverens hukommelse.

## Eksempel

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

<small>Kilder: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Set den 2026-12-13.</small>
