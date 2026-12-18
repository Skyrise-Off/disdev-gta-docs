---
title: "State bags"
parent: "Noțiuni de bază FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/ro/fivem/basics/state-bags.html"
description: "State bags sunt perechi cheie/valoare atașate unei entități, unui jucător sau întregului server, sincronizate de OneSync. Ele înlocuiesc seriile de…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bags sunt perechi cheie/valoare atașate unei entități, unui jucător sau întregului server, sincronizate de OneSync. Ele înlocuiesc seriile de evenimente pentru starea partajată.

| Bag | Cod | Cine poate scrie (implicit) |
|---|---|---|
| Entitate | `Entity(vehicle).state.fuel` | serverul și proprietarul entității |
| Jucător | `Player(source).state.job` (server), `LocalPlayer.state.job` (client) | serverul și acel jucător |
| Global | `GlobalState.weather` | doar serverul |

- Starea setată de server este replicată; starea setată de un client nu este, decât dacă folosește `state:set(key, value, true)`.
- Se replică doar cheia de nivel superior: `state.x.y = 1` nu este trimis. Folosește chei simple, precum `state['x:y']`.
- `setr sv_stateBagStrictMode true` (server 12739+) permite scrierea doar serverului. Nu te baza niciodată pe o valoare pe care un client ar fi putut-o scrie: verifică permisiunile în memoria serverului.

## Exemplu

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

<small>Surse: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Consultat la 2026-12-13.</small>
