---
title: "fxmanifest.lua"
parent: "Podstawy FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/pl/fivem/basics/fxmanifest.html"
description: "Dokumentacja dla twórców skryptów FiveM i modów GTA o grach GTA, zaczynając od GTA V (fakty i linki; brak powiązań z Rockstar Games)."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Pole | Znaczenie |
|---|---|
| `fx_version` | Wersja manifestu: `cerulean` (aktualna; NUI w bezpiecznym kontekście, callbacki NUI przez `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) lub `common` (tylko API CitizenFX). |
| `author / description / version` | Dowolne metadane; w ten sam sposób można dodać każdy inny klucz. |
| `client_script(s)` | Pliki uruchamiane po stronie klienta. Rozszerzenie wybiera środowisko: `.lua`, `.js`, `.net.dll`. Wzorce glob działają (`client/*.lua`). |
| `server_script(s)` | Pliki uruchamiane na serwerze. |
| `shared_script(s)` | Pliki uruchamiane po obu stronach (konfiguracja, lokalizacje, `@ox_lib/init.lua`). |
| `file(s)` | Pliki wysyłane do klientów bez uruchamiania: pliki NUI, JSON, pliki danych. |
| `ui_page` | Strona HTML interfejsu NUI (plik musi być też w `files`). |
| `dependency / dependencies` | Resource'y, które muszą wystartować wcześniej, oraz ograniczenia: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Ten resource zastępuje inny (na przykład `provide 'mysql-async'`). |
| `data_file` | Plik danych gry danego typu: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Oznacza resource mapy (`this_is_a_map 'yes'`). |
| `loadscreen` | Ekran ładowania w HTML; `loadscreen_manual_shutdown 'yes'` zostawia go, dopóki skrypt go nie zamknie. |
| `escrow_ignore` | Pliki pozostające czytelne, gdy resource przechodzi przez Asset Escrow. |
| `server_only` | Klienci nie pobierają nic z tego resource'a. |
| `node_version` | Wersja Node.js dla JS na serwerze: domyślnie `16`, dostępna `22`. |
| `lua54` | Przestarzałe: każdy skrypt Lua działa teraz na Lua 5.4. |

## Przykład

```lua
fx_version 'cerulean'
game 'gta5'

author 'You'
description 'Example resource'
version '1.0.0'

shared_scripts { '@ox_lib/init.lua', 'config.lua' }
client_scripts { 'client/*.lua' }
server_scripts { '@oxmysql/lib/MySQL.lua', 'server/*.lua' }

ui_page 'web/index.html'
files { 'web/index.html', 'web/assets/*' }

dependencies { 'ox_lib', 'oxmysql', '/onesync' }
```

<small>Źródła: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Sprawdzono 2026-12-13.</small>
