---
title: "Opbouw van een resource"
parent: "FiveM-basis"
grand_parent: "FiveM"
nav_order: 1
permalink: "/nl/fivem/basics/resource-structure.html"
description: "Een resource is een map in resources/ met een fxmanifest.lua. De server kan hem op elk moment starten, stoppen en herstarten. Mappen met vierkante haken,…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Opbouw van een resource

Een resource is een map in `resources/` met een `fxmanifest.lua`. De server kan hem op elk moment starten, stoppen en herstarten. Mappen met vierkante haken, zoals `[gameplay]`, zijn categorieën: `ensure [gameplay]` start alles wat erin staat.

- **Clientscripts** draaien in de game van elke speler: tekenen, besturing, NUI, natives die op de lokale wereld inwerken.
- **Serverscripts** draaien één keer op de server: database, geld, items, rechten. De server moet alles controleren wat een client stuurt.
- **Gedeelde scripts** draaien aan beide kanten: configuratie, locales, constanten.

Client en server praten met events (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), met callbacks (`lib.callback` van ox_lib of die van het framework zelf) en delen status via state bags. Resources roepen elkaar aan met exports.

Runtimes: **Lua** (CfxLua, Lua 5.4 met vectors, quaternions en backtick-hashes zoals `` `adder` ``), **JavaScript** (ES2017 op de client; Node.js 16 op de server, of 22 met `node_version '22'`) en **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Bronnen: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Geraadpleegd op 2026-12-13.</small>
