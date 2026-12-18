---
title: "Erőforrás felépítése"
parent: "FiveM alapok"
grand_parent: "FiveM"
nav_order: 1
permalink: "/hu/fivem/basics/resource-structure.html"
description: "A resource a resources/ mappában lévő mappa, benne egy fxmanifest.lua fájllal. A szerver bármikor elindíthatja, leállíthatja és újraindíthatja. A szögletes…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Erőforrás felépítése

A resource a `resources/` mappában lévő mappa, benne egy `fxmanifest.lua` fájllal. A szerver bármikor elindíthatja, leállíthatja és újraindíthatja. A szögletes zárójelben megadott nevű mappák, például a `[gameplay]`, kategóriák: az `ensure [gameplay]` mindent elindít, ami bennük van.

- A **client scriptek** minden játékos játékában futnak: rajzolás, irányítás, NUI, a helyi világra ható native-ok.
- A **server scriptek** egyszer futnak a szerveren: adatbázis, pénz, tárgyak, jogosultságok. A szervernek mindent ellenőriznie kell, amit a kliens küld.
- A **shared scriptek** mindkét oldalon futnak: konfiguráció, locale-ok, konstansok.

A kliens és a szerver eseményekkel (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), callbackekkel (az ox_lib `lib.callback`-je vagy a framework sajátja) kommunikál, az állapotot pedig state bagekkel osztja meg. A resource-ok exportokkal hívják egymást.

Futtatókörnyezetek: **Lua** (CfxLua, Lua 5.4 vektorokkal, quaternionokkal és backtickes hashekkel, például `` `adder` ``), **JavaScript** (ES2017 a kliensen; Node.js 16 a szerveren, vagy 22 a `node_version '22'` megadásával) és **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Források: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Megtekintve: 2026-12-13.</small>
