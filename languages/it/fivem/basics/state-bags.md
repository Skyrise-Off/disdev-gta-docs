---
title: "State bags"
parent: "Basi di FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/it/fivem/basics/state-bags.html"
description: "Gli state bag sono coppie chiave/valore associate a un'entità, a un giocatore o all'intero server, sincronizzate da OneSync. Sostituiscono raffiche di…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

Gli state bag sono coppie chiave/valore associate a un'entità, a un giocatore o all'intero server, sincronizzate da OneSync. Sostituiscono raffiche di eventi per lo stato condiviso.

| Bag | Codice | Chi può scrivere (default) |
|---|---|---|
| Entità | `Entity(vehicle).state.fuel` | il server e il proprietario dell'entità |
| Giocatore | `Player(source).state.job` (server), `LocalPlayer.state.job` (client) | il server e quel giocatore |
| Globale | `GlobalState.weather` | solo il server |

- Lo stato impostato dal server viene replicato; quello impostato da un client no, a meno di usare `state:set(key, value, true)`.
- Viene replicata solo la chiave di primo livello: `state.x.y = 1` non viene inviato. Usa chiavi piatte come `state['x:y']`.
- `setr sv_stateBagStrictMode true` (server 12739+) permette la scrittura solo al server. Non fidarti mai di un valore che un client potrebbe scrivere: controlla i permessi nella memoria del server.

## Esempio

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

<small>Fonti: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Consultato il 2026-12-13.</small>
