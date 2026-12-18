---
title: "Estrutura de um recurso"
parent: "Noções básicas de FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/pt-br/fivem/basics/resource-structure.html"
description: "Um resource é uma pasta dentro de resources/ com um fxmanifest.lua. O servidor pode iniciar, parar e reiniciar o resource a qualquer momento. Pastas com…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Estrutura de um recurso

Um resource é uma pasta dentro de `resources/` com um `fxmanifest.lua`. O servidor pode iniciar, parar e reiniciar o resource a qualquer momento. Pastas com nome entre colchetes, como `[gameplay]`, são categorias: `ensure [gameplay]` inicia tudo o que está dentro.

- **Scripts de client** rodam no jogo de cada jogador: desenho na tela, controles, NUI, natives que agem no mundo local.
- **Scripts de server** rodam uma única vez no servidor: banco de dados, dinheiro, itens, permissões. O servidor deve verificar tudo o que um client envia.
- **Scripts compartilhados** rodam nos dois lados: configuração, locales, constantes.

Client e server se comunicam por eventos (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), por callbacks (`lib.callback` da ox_lib ou os do próprio framework) e compartilham estado com state bags. Os resources chamam uns aos outros com exports.

Runtimes: **Lua** (CfxLua, Lua 5.4 com vetores, quaternions e hashes com crase como `` `adder` ``), **JavaScript** (ES2017 no client; Node.js 16 no server, ou 22 com `node_version '22'`) e **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Fontes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Consultado em 2026-12-13.</small>
