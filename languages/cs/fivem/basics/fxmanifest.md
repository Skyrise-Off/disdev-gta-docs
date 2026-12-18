---
title: "fxmanifest.lua"
parent: "Základy FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/cs/fivem/basics/fxmanifest.html"
description: "Dokumentace pro vývojáře skriptů FiveM a modů GTA o hrách GTA, počínaje GTA V (fakta a odkazy; bez vazby na Rockstar Games)."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Pole | Význam |
|---|---|
| `fx_version` | Verze manifestu: `cerulean` (aktuální; NUI v zabezpečeném kontextu, NUI callbacky přes `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) nebo `common` (pouze API CitizenFX). |
| `author / description / version` | Volná metadata; stejným způsobem lze přidat libovolný další klíč. |
| `client_script(s)` | Soubory spouštěné na klientu. Runtime určuje přípona: `.lua`, `.js`, `.net.dll`. Fungují zástupné vzory (`client/*.lua`). |
| `server_script(s)` | Soubory spouštěné na serveru. |
| `shared_script(s)` | Soubory spouštěné na obou stranách (konfigurace, lokalizace, `@ox_lib/init.lua`). |
| `file(s)` | Soubory odesílané klientům bez spuštění: soubory NUI, JSON, datové soubory. |
| `ui_page` | HTML stránka NUI (soubor musí být také v `files`). |
| `dependency / dependencies` | Resourcy, které se musí spustit dříve, a omezení: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Tento resource nahrazuje jiný (například `provide 'mysql-async'`). |
| `data_file` | Datový soubor hry daného typu: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Označuje resource s mapou (`this_is_a_map 'yes'`). |
| `loadscreen` | HTML načítací obrazovka; `loadscreen_manual_shutdown 'yes'` ji ponechá, dokud ji skript nezavře. |
| `escrow_ignore` | Soubory ponechané čitelné, když resource projde Asset Escrow. |
| `server_only` | Klienti z tohoto resourcu nestahují nic. |
| `node_version` | Verze Node.js pro serverový JS: ve výchozím stavu `16`, k dispozici je `22`. |
| `lua54` | Zastaralé: každý skript v Lua nyní běží na Lua 5.4. |

## Příklad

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

<small>Zdroje: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Navštíveno 2026-12-13.</small>
