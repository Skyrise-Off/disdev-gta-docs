---
title: "State bags"
parent: "Bases de FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/fr/fivem/basics/state-bags.html"
description: "Les state bags sont des paires clé/valeur attachées à une entité, un joueur ou tout le serveur, synchronisées par OneSync. Ils remplacent les rafales…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

Les state bags sont des paires clé/valeur attachées à une entité, un joueur ou tout le serveur, synchronisées par OneSync. Ils remplacent les rafales d'events pour un état partagé.

| Sac | Code | Qui peut écrire (par défaut) |
|---|---|---|
| Entité | `Entity(vehicle).state.fuel` | le serveur et le propriétaire de l'entité |
| Joueur | `Player(source).state.job` (serveur), `LocalPlayer.state.job` (client) | le serveur et ce joueur |
| Global | `GlobalState.weather` | le serveur seulement |

- Un état écrit par le serveur est répliqué ; écrit par un client, il ne l'est pas, sauf avec `state:set(key, value, true)`.
- Seule la clé du premier niveau est répliquée : `state.x.y = 1` n'est pas envoyé. Utilisez des clés plates comme `state['x:y']`.
- `setr sv_stateBagStrictMode true` (serveur 12739+) ne laisse écrire que le serveur. Ne faites jamais confiance à une valeur qu'un client pourrait écrire : vérifiez les droits dans la mémoire du serveur.

## Exemple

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

<small>Sources: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Consulté le 2026-12-13.</small>
