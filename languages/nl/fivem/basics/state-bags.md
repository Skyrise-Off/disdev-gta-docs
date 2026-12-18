---
title: "State bags"
parent: "FiveM-basis"
grand_parent: "FiveM"
nav_order: 3
permalink: "/nl/fivem/basics/state-bags.html"
description: "State bags zijn sleutel/waarde-paren die aan een entiteit, een speler of de hele server hangen en door OneSync worden gesynchroniseerd. Ze vervangen een…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bags zijn sleutel/waarde-paren die aan een entiteit, een speler of de hele server hangen en door OneSync worden gesynchroniseerd. Ze vervangen een stortvloed aan events voor gedeelde status.

| Bag | Code | Wie mag schrijven (standaard) |
|---|---|---|
| Entiteit | `Entity(vehicle).state.fuel` | de server en de eigenaar van de entiteit |
| Speler | `Player(source).state.job` (server), `LocalPlayer.state.job` (client) | de server en die speler |
| Globaal | `GlobalState.weather` | alleen de server |

- Status die de server instelt wordt gerepliceerd; status die een client instelt niet, tenzij die `state:set(key, value, true)` gebruikt.
- Alleen de sleutel op het hoogste niveau wordt gerepliceerd: `state.x.y = 1` wordt niet verstuurd. Gebruik platte sleutels zoals `state['x:y']`.
- `setr sv_stateBagStrictMode true` (server 12739+) laat alleen de server schrijven. Vertrouw nooit een waarde die een client kan schrijven: controleer rechten in het servergeheugen.

## Voorbeeld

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

<small>Bronnen: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Geraadpleegd op 2026-12-13.</small>
