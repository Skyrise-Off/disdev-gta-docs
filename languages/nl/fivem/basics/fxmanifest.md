---
title: "fxmanifest.lua"
parent: "FiveM-basis"
grand_parent: "FiveM"
nav_order: 2
permalink: "/nl/fivem/basics/fxmanifest.html"
description: "Documentatie voor ontwikkelaars van FiveM-scripts en GTA-mods over de GTA-games, te beginnen met GTA V (feiten en links; niet verbonden aan Rockstar Games)."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Veld | Betekenis |
|---|---|
| `fx_version` | Manifestversie: `cerulean` (huidig; NUI in een beveiligde context, NUI-callbacks via `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) of `common` (alleen CitizenFX-API's). |
| `author / description / version` | Vrije metadata; op dezelfde manier kun je elke andere sleutel toevoegen. |
| `client_script(s)` | Bestanden die op de client draaien. De extensie bepaalt de runtime: `.lua`, `.js`, `.net.dll`. Globs werken (`client/*.lua`). |
| `server_script(s)` | Bestanden die op de server draaien. |
| `shared_script(s)` | Bestanden die aan beide kanten draaien (config, locales, `@ox_lib/init.lua`). |
| `file(s)` | Bestanden die naar de clients worden gestuurd zonder uitgevoerd te worden: NUI-bestanden, JSON, databestanden. |
| `ui_page` | HTML-pagina van de NUI (het bestand moet ook in `files` staan). |
| `dependency / dependencies` | Resources die eerst moeten starten, en beperkingen: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Deze resource vervangt een andere (bijvoorbeeld `provide 'mysql-async'`). |
| `data_file` | Gamedatabestand van een bepaald type: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Markeert een map-resource (`this_is_a_map 'yes'`). |
| `loadscreen` | HTML-laadscherm; `loadscreen_manual_shutdown 'yes'` houdt het open tot het script het sluit. |
| `escrow_ignore` | Bestanden die leesbaar blijven wanneer de resource door Asset Escrow gaat. |
| `server_only` | Clients downloaden niets van deze resource. |
| `node_version` | Node.js-versie van server-JS: standaard `16`, `22` beschikbaar. |
| `lua54` | Verouderd: elk Lua-script draait nu op Lua 5.4. |

## Voorbeeld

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

<small>Bronnen: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Geraadpleegd op 2026-12-13.</small>
