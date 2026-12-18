---
title: "State bags"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/es/fivem/basics/state-bags.html"
description: "Los state bags son pares clave/valor asociados a una entidad, a un jugador o a todo el servidor, sincronizados por OneSync. Sustituyen a las ráfagas de…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

Los state bags son pares clave/valor asociados a una entidad, a un jugador o a todo el servidor, sincronizados por OneSync. Sustituyen a las ráfagas de eventos para el estado compartido.

| Bag | Código | Quién puede escribir (por defecto) |
|---|---|---|
| Entidad | `Entity(vehicle).state.fuel` | el servidor y el propietario de la entidad |
| Jugador | `Player(source).state.job` (servidor), `LocalPlayer.state.job` (cliente) | el servidor y ese jugador |
| Global | `GlobalState.weather` | solo el servidor |

- El estado fijado por el servidor se replica; el fijado por un cliente no, salvo que use `state:set(key, value, true)`.
- Solo se replica la clave de primer nivel: `state.x.y = 1` no se envía. Usa claves planas como `state['x:y']`.
- `setr sv_stateBagStrictMode true` (servidor 12739+) hace que solo escriba el servidor. Nunca te fíes de un valor que un cliente pueda escribir: comprueba los permisos en la memoria del servidor.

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

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Consultado el 2026-12-13.</small>
