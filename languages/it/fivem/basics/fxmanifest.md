---
title: "fxmanifest.lua"
parent: "Basi di FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/it/fivem/basics/fxmanifest.html"
description: "Documentazione per sviluppatori di script FiveM e mod di GTA sui giochi GTA, a partire da GTA V (fatti e link; non affiliata a Rockstar Games)."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Campo | Significato |
|---|---|
| `fx_version` | Versione del manifest: `cerulean` (attuale; NUI in un contesto sicuro, callback NUI tramite `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) o `common` (solo API CitizenFX). |
| `author / description / version` | Metadati liberi; si può aggiungere qualsiasi altra chiave allo stesso modo. |
| `client_script(s)` | File eseguiti sul client. L'estensione sceglie il runtime: `.lua`, `.js`, `.net.dll`. I glob funzionano (`client/*.lua`). |
| `server_script(s)` | File eseguiti sul server. |
| `shared_script(s)` | File eseguiti su entrambi i lati (config, localizzazioni, `@ox_lib/init.lua`). |
| `file(s)` | File inviati ai client senza essere eseguiti: file NUI, JSON, file di dati. |
| `ui_page` | Pagina HTML della NUI (il file deve essere presente anche in `files`). |
| `dependency / dependencies` | Resource che devono partire per prime e vincoli: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Questa resource sostituisce un'altra (per esempio `provide 'mysql-async'`). |
| `data_file` | File di dati del gioco di un dato tipo: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Indica una resource di mappa (`this_is_a_map 'yes'`). |
| `loadscreen` | Schermata di caricamento in HTML; `loadscreen_manual_shutdown 'yes'` la mantiene finché lo script non la chiude. |
| `escrow_ignore` | File lasciati leggibili quando la resource passa per l'Asset Escrow. |
| `server_only` | I client non scaricano nulla da questa resource. |
| `node_version` | Versione di Node.js per il JS server: `16` di default, `22` disponibile. |
| `lua54` | Deprecato: ogni script Lua ora gira su Lua 5.4. |

## Esempio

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

<small>Fonti: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Consultato il 2026-12-13.</small>
