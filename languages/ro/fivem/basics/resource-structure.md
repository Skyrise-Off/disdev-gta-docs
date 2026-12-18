---
title: "Structura unei resurse"
parent: "Noțiuni de bază FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/ro/fivem/basics/resource-structure.html"
description: "O resursă (resource) este un folder din resources/ care conține un fxmanifest.lua. Serverul o poate porni, opri și reporni oricând. Folderele cu nume între…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Structura unei resurse

O resursă (resource) este un folder din `resources/` care conține un `fxmanifest.lua`. Serverul o poate porni, opri și reporni oricând. Folderele cu nume între paranteze drepte, precum `[gameplay]`, sunt categorii: `ensure [gameplay]` pornește tot ce conține.

- **Scripturile client** rulează în jocul fiecărui jucător: desen pe ecran, controale, NUI, native care acționează asupra lumii locale.
- **Scripturile server** rulează o singură dată, pe server: baza de date, banii, obiectele, permisiunile. Serverul trebuie să verifice tot ce trimite un client.
- **Scripturile shared** rulează pe ambele părți: configurație, traduceri, constante.

Clientul și serverul comunică prin evenimente (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), prin callback-uri (`lib.callback` din ox_lib sau cele ale framework-ului) și își împart starea prin state bags. Resursele se apelează între ele prin exports.

Runtime-uri: **Lua** (CfxLua, Lua 5.4 cu vectori, cuaternioni și hash-uri cu apostrof invers, precum `` `adder` ``), **JavaScript** (ES2017 pe client; Node.js 16 pe server, sau 22 cu `node_version '22'`) și **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Surse: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Consultat la 2026-12-13.</small>
