---
title: "fxmanifest.lua"
parent: "Grundlæggende FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/da/fivem/basics/fxmanifest.html"
description: "Dokumentation for udviklere af FiveM-scripts og GTA-mods om GTA-spillene, begyndende med GTA V (fakta og links; ikke tilknyttet Rockstar Games)."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Felt | Betydning |
|---|---|
| `fx_version` | Manifestversion: `cerulean` (nuværende; NUI i sikker kontekst, NUI-callbacks over `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) eller `common` (kun CitizenFX-API'er). |
| `author / description / version` | Frie metadata; andre nøgler kan tilføjes på samme måde. |
| `client_script(s)` | Filer, der kører på clienten. Filendelsen vælger runtime: `.lua`, `.js`, `.net.dll`. Globs virker (`client/*.lua`). |
| `server_script(s)` | Filer, der kører på serveren. |
| `shared_script(s)` | Filer, der kører på begge sider (config, locales, `@ox_lib/init.lua`). |
| `file(s)` | Filer, der sendes til clients uden at blive kørt: NUI-filer, JSON, datafiler. |
| `ui_page` | HTML-side til NUI (filen skal også stå i `files`). |
| `dependency / dependencies` | Resources, der skal starte først, og begrænsninger: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Denne resource erstatter en anden (for eksempel `provide 'mysql-async'`). |
| `data_file` | Spildatafil af en given type: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Markerer en map-resource (`this_is_a_map 'yes'`). |
| `loadscreen` | HTML-indlæsningsskærm; `loadscreen_manual_shutdown 'yes'` beholder den, til scriptet lukker den. |
| `escrow_ignore` | Filer, der forbliver læsbare, når resourcen går gennem Asset Escrow. |
| `server_only` | Clients downloader intet fra denne resource. |
| `node_version` | Node.js-version til server-JS: `16` som standard, `22` er tilgængelig. |
| `lua54` | Forældet: alle Lua-scripts kører nu på Lua 5.4. |

## Eksempel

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

<small>Kilder: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Set den 2026-12-13.</small>
