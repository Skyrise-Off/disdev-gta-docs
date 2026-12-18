---
title: "fxmanifest.lua"
parent: "Grunderna i FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/sv/fivem/basics/fxmanifest.html"
description: "Dokumentation för utvecklare av FiveM-skript och GTA-moddar om GTA-spelen, med början i GTA V (fakta och länkar; inte knuten till Rockstar Games)."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Fält | Betydelse |
|---|---|
| `fx_version` | Manifestversion: `cerulean` (aktuell; NUI i en säker kontext, NUI-callbacks över `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) eller `common` (endast CitizenFX-API:er). |
| `author / description / version` | Fria metadata; valfri annan nyckel kan läggas till på samma sätt. |
| `client_script(s)` | Filer som körs på klienten. Filändelsen avgör körmiljön: `.lua`, `.js`, `.net.dll`. Globs fungerar (`client/*.lua`). |
| `server_script(s)` | Filer som körs på servern. |
| `shared_script(s)` | Filer som körs på båda sidor (konfiguration, språkfiler, `@ox_lib/init.lua`). |
| `file(s)` | Filer som skickas till klienterna utan att köras: NUI-filer, JSON, datafiler. |
| `ui_page` | HTML-sida för NUI (filen måste också finnas i `files`). |
| `dependency / dependencies` | Resources som måste starta först, och villkor: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Den här resourcen ersätter en annan (till exempel `provide 'mysql-async'`). |
| `data_file` | Spelets datafil av en given typ: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Markerar en kartresource (`this_is_a_map 'yes'`). |
| `loadscreen` | HTML-laddningsskärm; `loadscreen_manual_shutdown 'yes'` behåller den tills skriptet stänger den. |
| `escrow_ignore` | Filer som förblir läsbara när resourcen går genom Asset Escrow. |
| `server_only` | Klienterna laddar inte ner något från den här resourcen. |
| `node_version` | Node.js-version för JS på servern: `16` som standard, `22` finns. |
| `lua54` | Föråldrad: alla Lua-skript körs numera på Lua 5.4. |

## Exempel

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

<small>Källor: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Hämtad 2026-12-13.</small>
