---
title: "State bags"
parent: "Základy FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/cs/fivem/basics/state-bags.html"
description: "State bagy jsou dvojice klíč/hodnota připojené k entitě, hráči nebo celému serveru a synchronizované pomocí OneSync. Nahrazují nárazové posílání eventů pro…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bagy jsou dvojice klíč/hodnota připojené k entitě, hráči nebo celému serveru a synchronizované pomocí OneSync. Nahrazují nárazové posílání eventů pro sdílený stav.

| Bag | Kód | Kdo může zapisovat (výchozí) |
|---|---|---|
| Entita | `Entity(vehicle).state.fuel` | server a vlastník entity |
| Hráč | `Player(source).state.job` (server), `LocalPlayer.state.job` (klient) | server a daný hráč |
| Globální | `GlobalState.weather` | pouze server |

- Stav nastavený serverem se replikuje; stav nastavený klientem ne, pokud nepoužije `state:set(key, value, true)`.
- Replikuje se pouze klíč nejvyšší úrovně: `state.x.y = 1` se neodešle. Používej ploché klíče, například `state['x:y']`.
- `setr sv_stateBagStrictMode true` (server 12739+) umožní zápis jen serveru. Nikdy nevěř hodnotě, kterou mohl zapsat klient: oprávnění ověřuj v paměti serveru.

## Příklad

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

<small>Zdroje: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Navštíveno 2026-12-13.</small>
