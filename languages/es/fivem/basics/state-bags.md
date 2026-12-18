---
title: "State bags"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/es/fivem/basics/state-bags.html"
description: "State bags are key/value pairs attached to an entity, a player or the whole server, synced by OneSync. They replace bursts of events for shared state."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bags are key/value pairs attached to an entity, a player or the whole server, synced by OneSync. They replace bursts of events for shared state.

| Bag | Code | Who can write (default) |
|---|---|---|
| Entity | `Entity(vehicle).state.fuel` | the server and the entity's owner |
| Player | `Player(source).state.job` (server), `LocalPlayer.state.job` (client) | the server and that player |
| Global | `GlobalState.weather` | the server only |

- State set by the server is replicated; state set by a client is not, unless it uses `state:set(key, value, true)`.
- Only the top-level key replicates: `state.x.y = 1` is not sent. Use flat keys such as `state['x:y']`.
- `setr sv_stateBagStrictMode true` (server 12739+) lets only the server write. Never trust a value a client could write: check permissions in server memory.

## Ejemplo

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

<small>Las descripciones técnicas están en inglés.</small>

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Consultado el 2026-12-13.</small>
