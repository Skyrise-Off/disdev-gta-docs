---
title: "Aufbau einer Ressource"
parent: "FiveM-Grundlagen"
grand_parent: "FiveM"
nav_order: 1
permalink: "/de/fivem/basics/resource-structure.html"
description: "Eine Resource ist ein Ordner in resources/ mit einer fxmanifest.lua. Der Server kann sie jederzeit starten, stoppen und neu starten. Ordner in eckigen…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Aufbau einer Ressource

Eine Resource ist ein Ordner in `resources/` mit einer `fxmanifest.lua`. Der Server kann sie jederzeit starten, stoppen und neu starten. Ordner in eckigen Klammern wie `[gameplay]` sind Kategorien: `ensure [gameplay]` startet alles darin.

- **Client-Scripts** laufen im Spiel jedes Spielers: Zeichnen, Steuerung, NUI, Natives, die auf die lokale Welt wirken.
- **Server-Scripts** laufen einmal auf dem Server: Datenbank, Geld, Items, Berechtigungen. Der Server muss alles prüfen, was ein Client sendet.
- **Shared-Scripts** laufen auf beiden Seiten: Konfiguration, Locales, Konstanten.

Client und Server kommunizieren über Events (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`) und Callbacks (ox_lib `lib.callback` oder die des Frameworks) und teilen Zustand über State Bags. Resources rufen sich gegenseitig über Exports auf.

Laufzeiten: **Lua** (CfxLua, Lua 5.4 mit Vektoren, Quaternionen und Backtick-Hashes wie `` `adder` ``), **JavaScript** (ES2017 auf dem Client; Node.js 16 auf dem Server, oder 22 mit `node_version '22'`) und **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Quellen: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Abgerufen am 2026-12-13.</small>
