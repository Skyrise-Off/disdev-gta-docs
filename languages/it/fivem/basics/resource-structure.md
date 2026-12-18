---
title: "Struttura di una risorsa"
parent: "Basi di FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/it/fivem/basics/resource-structure.html"
description: "Una resource è una cartella in resources/ con un fxmanifest.lua. Il server può avviarla, fermarla e riavviarla in qualsiasi momento. Le cartelle con il nome…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Struttura di una risorsa

Una resource è una cartella in `resources/` con un `fxmanifest.lua`. Il server può avviarla, fermarla e riavviarla in qualsiasi momento. Le cartelle con il nome tra parentesi quadre, come `[gameplay]`, sono categorie: `ensure [gameplay]` avvia tutto ciò che contengono.

- Gli **script client** girano nel gioco di ogni giocatore: grafica, controlli, NUI, native che agiscono sul mondo locale.
- Gli **script server** girano una sola volta sul server: database, denaro, oggetti, permessi. Il server deve verificare tutto ciò che invia un client.
- Gli **script shared** girano su entrambi i lati: configurazione, localizzazioni, costanti.

Client e server comunicano con gli eventi (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), con le callback (`lib.callback` di ox_lib o quelle del framework) e condividono lo stato con gli state bag. Le resource si chiamano tra loro con gli export.

Runtime: **Lua** (CfxLua, Lua 5.4 con vettori, quaternioni e hash tra apici inversi come `` `adder` ``), **JavaScript** (ES2017 sul client; Node.js 16 sul server, o 22 con `node_version '22'`) e **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Fonti: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Consultato il 2026-12-13.</small>
