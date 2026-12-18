---
title: "Budowa zasobu"
parent: "Podstawy FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/pl/fivem/basics/resource-structure.html"
description: "Resource to folder w resources/ z plikiem fxmanifest.lua. Serwer może go uruchomić, zatrzymać i zrestartować w dowolnej chwili. Foldery w nawiasach…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Budowa zasobu

Resource to folder w `resources/` z plikiem `fxmanifest.lua`. Serwer może go uruchomić, zatrzymać i zrestartować w dowolnej chwili. Foldery w nawiasach kwadratowych, np. `[gameplay]`, to kategorie: `ensure [gameplay]` uruchamia wszystko, co w środku.

- **Skrypty klienta** działają w grze każdego gracza: rysowanie, sterowanie, NUI, natywki działające na lokalny świat.
- **Skrypty serwera** działają raz, na serwerze: baza danych, pieniądze, przedmioty, uprawnienia. Serwer musi sprawdzać wszystko, co wyśle klient.
- **Skrypty współdzielone** działają po obu stronach: konfiguracja, lokalizacje, stałe.

Klient i serwer komunikują się przez eventy (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), callbacki (`lib.callback` z ox_lib lub własne frameworka) i współdzielą stan przez state bagi. Resource'y wywołują się nawzajem przez exporty.

Środowiska uruchomieniowe: **Lua** (CfxLua, czyli Lua 5.4 z wektorami, kwaternionami i hashami w backtickach, np. `` `adder` ``), **JavaScript** (ES2017 po stronie klienta; Node.js 16 na serwerze lub 22 z `node_version '22'`) oraz **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Źródła: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Sprawdzono 2026-12-13.</small>
