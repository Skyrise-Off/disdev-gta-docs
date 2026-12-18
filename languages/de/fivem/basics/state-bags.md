---
title: "State bags"
parent: "FiveM-Grundlagen"
grand_parent: "FiveM"
nav_order: 3
permalink: "/de/fivem/basics/state-bags.html"
description: "State Bags sind Schlüssel-Wert-Paare, die an eine Entity, einen Spieler oder den ganzen Server gebunden sind und von OneSync synchronisiert werden. Sie…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State Bags sind Schlüssel-Wert-Paare, die an eine Entity, einen Spieler oder den ganzen Server gebunden sind und von OneSync synchronisiert werden. Sie ersetzen Event-Schwälle für geteilten Zustand.

| Bag | Code | Wer schreiben darf (Standard) |
|---|---|---|
| Entity | `Entity(vehicle).state.fuel` | der Server und der Besitzer der Entity |
| Spieler | `Player(source).state.job` (Server), `LocalPlayer.state.job` (Client) | der Server und dieser Spieler |
| Global | `GlobalState.weather` | nur der Server |

- Vom Server gesetzter Zustand wird repliziert; von einem Client gesetzter nicht, außer er nutzt `state:set(key, value, true)`.
- Nur der Schlüssel der obersten Ebene wird repliziert: `state.x.y = 1` wird nicht gesendet. Nutze flache Schlüssel wie `state['x:y']`.
- `setr sv_stateBagStrictMode true` (Server 12739+) erlaubt nur dem Server das Schreiben. Vertraue nie einem Wert, den ein Client schreiben könnte: Prüfe Berechtigungen im Server-Speicher.

## Beispiel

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

<small>Quellen: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Abgerufen am 2026-12-13.</small>
