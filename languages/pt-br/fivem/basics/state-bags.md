---
title: "State bags"
parent: "Noções básicas de FiveM"
grand_parent: "FiveM"
nav_order: 3
permalink: "/pt-br/fivem/basics/state-bags.html"
description: "State bags são pares chave/valor ligados a uma entidade, a um jogador ou ao servidor inteiro, sincronizados pelo OneSync. Substituem rajadas de eventos para…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bags são pares chave/valor ligados a uma entidade, a um jogador ou ao servidor inteiro, sincronizados pelo OneSync. Substituem rajadas de eventos para estado compartilhado.

| Bag | Código | Quem pode escrever (padrão) |
|---|---|---|
| Entidade | `Entity(vehicle).state.fuel` | o servidor e o dono da entidade |
| Jogador | `Player(source).state.job` (server), `LocalPlayer.state.job` (client) | o servidor e esse jogador |
| Global | `GlobalState.weather` | somente o servidor |

- O estado definido pelo servidor é replicado; o definido por um client não é, a menos que use `state:set(key, value, true)`.
- Só a chave de nível superior é replicada: `state.x.y = 1` não é enviado. Use chaves planas como `state['x:y']`.
- `setr sv_stateBagStrictMode true` (server 12739+) permite que só o servidor escreva. Nunca confie em um valor que um client poderia escrever: verifique as permissões na memória do servidor.

## Exemplo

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

<small>Fontes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Consultado em 2026-12-13.</small>
