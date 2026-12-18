---
title: "Resursens uppbyggnad"
parent: "Grunderna i FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/sv/fivem/basics/resource-structure.html"
description: "En resource är en mapp i resources/ med en fxmanifest.lua. Servern kan starta, stoppa och starta om den när som helst. Mappar med hakparenteser i namnet,…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Resursens uppbyggnad

En resource är en mapp i `resources/` med en `fxmanifest.lua`. Servern kan starta, stoppa och starta om den när som helst. Mappar med hakparenteser i namnet, som `[gameplay]`, är kategorier: `ensure [gameplay]` startar allt som finns i dem.

- **Klientskript** körs i varje spelares spel: ritning, kontroller, NUI, natives som påverkar den lokala världen.
- **Serverskript** körs en gång på servern: databas, pengar, föremål, behörigheter. Servern måste kontrollera allt en klient skickar.
- **Delade skript** körs på båda sidor: konfiguration, språkfiler, konstanter.

Klient och server pratar med events (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), med callbacks (ox_lib `lib.callback` eller ramverkets egna) och delar tillstånd med state bags. Resources anropar varandra med exports.

Körmiljöer: **Lua** (CfxLua, Lua 5.4 med vektorer, kvaternioner och backtick-hashar som `` `adder` ``), **JavaScript** (ES2017 på klienten; Node.js 16 på servern, eller 22 med `node_version '22'`) och **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Källor: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Hämtad 2026-12-13.</small>
