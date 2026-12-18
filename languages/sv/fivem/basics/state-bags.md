---
title: "State bags"
parent: "Grunderna i FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/sv/fivem/basics/state-bags.html"
description: "State bags är nyckel/värde-par kopplade till en entitet, en spelare eller hela servern, synkade av OneSync. De ersätter en mängd events för delat tillstånd."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bags är nyckel/värde-par kopplade till en entitet, en spelare eller hela servern, synkade av OneSync. De ersätter en mängd events för delat tillstånd.

| Bag | Kod | Vem kan skriva (standard) |
|---|---|---|
| Entitet | `Entity(vehicle).state.fuel` | servern och entitetens ägare |
| Spelare | `Player(source).state.job` (server), `LocalPlayer.state.job` (klient) | servern och den spelaren |
| Global | `GlobalState.weather` | endast servern |

- Tillstånd som servern sätter replikeras; tillstånd som en klient sätter replikeras inte, om den inte använder `state:set(key, value, true)`.
- Bara nyckeln på översta nivån replikeras: `state.x.y = 1` skickas inte. Använd platta nycklar som `state['x:y']`.
- `setr sv_stateBagStrictMode true` (server 12739+) låter bara servern skriva. Lita aldrig på ett värde som en klient kan skriva: kontrollera behörigheter i serverns minne.

## Exempel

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

<small>Källor: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Hämtad 2026-12-13.</small>
