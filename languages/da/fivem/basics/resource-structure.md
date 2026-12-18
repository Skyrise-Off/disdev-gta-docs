---
title: "Ressourcens opbygning"
parent: "Grundlæggende FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/da/fivem/basics/resource-structure.html"
description: "En resource er en mappe i resources/ med en fxmanifest.lua. Serveren kan starte, stoppe og genstarte den når som helst. Mapper med navne i kantede…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ressourcens opbygning

En resource er en mappe i `resources/` med en `fxmanifest.lua`. Serveren kan starte, stoppe og genstarte den når som helst. Mapper med navne i kantede parenteser, som `[gameplay]`, er kategorier: `ensure [gameplay]` starter alt indeni.

- **Client-scripts** kører i hver spillers spil: tegning, styring, NUI, natives der virker på den lokale verden.
- **Server-scripts** kører én gang på serveren: database, penge, items, rettigheder. Serveren skal kontrollere alt, en client sender.
- **Shared-scripts** kører på begge sider: konfiguration, locales, konstanter.

Client og server taler sammen med events (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), med callbacks (ox_lib `lib.callback` eller frameworkets egne) og deler tilstand med state bags. Resources kalder hinanden med exports.

Runtimes: **Lua** (CfxLua, Lua 5.4 med vektorer, quaternions og backtick-hashes som `` `adder` ``), **JavaScript** (ES2017 på clienten; Node.js 16 på serveren, eller 22 med `node_version '22'`) og **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Kilder: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Set den 2026-12-13.</small>
