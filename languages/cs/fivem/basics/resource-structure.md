---
title: "Stavba zdroje"
parent: "Základy FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/cs/fivem/basics/resource-structure.html"
description: "Resource je složka v resources/ s fxmanifest.lua. Server ji může kdykoli spustit, zastavit a restartovat. Složky v hranatých závorkách, například…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Stavba zdroje

Resource je složka v `resources/` s `fxmanifest.lua`. Server ji může kdykoli spustit, zastavit a restartovat. Složky v hranatých závorkách, například `[gameplay]`, jsou kategorie: `ensure [gameplay]` spustí vše uvnitř.

- **Klientské skripty** běží ve hře každého hráče: vykreslování, ovládání, NUI, nativy působící na lokální svět.
- **Serverové skripty** běží jednou na serveru: databáze, peníze, předměty, oprávnění. Server musí zkontrolovat vše, co pošle klient.
- **Sdílené skripty** běží na obou stranách: konfigurace, lokalizace, konstanty.

Klient a server komunikují pomocí eventů (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), callbacků (`lib.callback` z ox_lib nebo vlastní callbacky frameworku) a sdílejí stav pomocí state bagů. Resourcy se volají navzájem přes exporty.

Runtime: **Lua** (CfxLua, Lua 5.4 s vektory, kvaterniony a hashi v zpětných apostrofech jako `` `adder` ``), **JavaScript** (ES2017 na klientu; Node.js 16 na serveru, nebo 22 s `node_version '22'`) a **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Zdroje: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Navštíveno 2026-12-13.</small>
