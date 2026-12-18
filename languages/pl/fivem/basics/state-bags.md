---
title: "State bags"
parent: "Podstawy FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/pl/fivem/basics/state-bags.html"
description: "State bagi to pary klucz/wartość przypisane do encji, gracza lub całego serwera, synchronizowane przez OneSync. Zastępują serie eventów przy współdzielonym…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bagi to pary klucz/wartość przypisane do encji, gracza lub całego serwera, synchronizowane przez OneSync. Zastępują serie eventów przy współdzielonym stanie.

| Bag | Kod | Kto może zapisywać (domyślnie) |
|---|---|---|
| Encja | `Entity(vehicle).state.fuel` | serwer i właściciel encji |
| Gracz | `Player(source).state.job` (serwer), `LocalPlayer.state.job` (klient) | serwer i ten gracz |
| Globalny | `GlobalState.weather` | tylko serwer |

- Stan ustawiony przez serwer jest replikowany; stan ustawiony przez klienta nie, chyba że użyje `state:set(key, value, true)`.
- Replikuje się tylko klucz najwyższego poziomu: `state.x.y = 1` nie zostanie wysłane. Używaj płaskich kluczy, np. `state['x:y']`.
- `setr sv_stateBagStrictMode true` (serwer 12739+) pozwala pisać tylko serwerowi. Nigdy nie ufaj wartości, którą klient mógłby zapisać: sprawdzaj uprawnienia w pamięci serwera.

## Przykład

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

<small>Źródła: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Sprawdzono 2026-12-13.</small>
