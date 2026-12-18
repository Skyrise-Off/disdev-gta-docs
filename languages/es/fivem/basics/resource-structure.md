---
title: "Estructura de un recurso"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/es/fivem/basics/resource-structure.html"
description: "A resource is a folder in resources/ with a fxmanifest.lua. The server can start, stop and restart it at any time. Folders named in brackets, like…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Estructura de un recurso

A resource is a folder in `resources/` with a `fxmanifest.lua`. The server can start, stop and restart it at any time. Folders named in brackets, like `[gameplay]`, are categories: `ensure [gameplay]` starts everything inside.

- **Client scripts** run in each player's game: drawing, controls, NUI, natives that act on the local world.
- **Server scripts** run once on the server: database, money, items, permissions. The server must check everything a client sends.
- **Shared scripts** run on both sides: configuration, locales, constants.

Client and server talk with events (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), with callbacks (ox_lib `lib.callback` or the framework's own), and share state with state bags. Resources call each other with exports.

Runtimes: **Lua** (CfxLua, Lua 5.4 with vectors, quaternions and backtick hashes like `` `adder` ``), **JavaScript** (ES2017 on the client; Node.js 16 on the server, or 22 with `node_version '22'`) and **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Las descripciones técnicas están en inglés.</small>

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Consultado el 2026-12-13.</small>
