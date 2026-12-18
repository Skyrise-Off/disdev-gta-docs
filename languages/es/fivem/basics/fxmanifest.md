---
title: "fxmanifest.lua"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/es/fivem/basics/fxmanifest.html"
description: "Documentación para desarrolladores de scripts de FiveM y mods de GTA sobre los juegos GTA, empezando por GTA V (datos y enlaces; sin afiliación con Rockstar Games)."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Campo | Significado |
|---|---|
| `fx_version` | Manifest version: `cerulean` (current; NUI in a secure context, NUI callbacks over `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) or `common` (CitizenFX APIs only). |
| `author / description / version` | Free metadata; any other key can be added the same way. |
| `client_script(s)` | Files run on the client. The extension picks the runtime: `.lua`, `.js`, `.net.dll`. Globs work (`client/*.lua`). |
| `server_script(s)` | Files run on the server. |
| `shared_script(s)` | Files run on both sides (config, locales, `@ox_lib/init.lua`). |
| `file(s)` | Files sent to clients without running them: NUI files, JSON, data files. |
| `ui_page` | HTML page of the NUI (the file must also be in `files`). |
| `dependency / dependencies` | Resources that must start first, and constraints: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | This resource replaces another one (for example `provide 'mysql-async'`). |
| `data_file` | Game data file of a given type: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Marks a map resource (`this_is_a_map 'yes'`). |
| `loadscreen` | HTML loading screen; `loadscreen_manual_shutdown 'yes'` keeps it until the script closes it. |
| `escrow_ignore` | Files left readable when the resource goes through Asset Escrow. |
| `server_only` | Clients download nothing from this resource. |
| `node_version` | Node.js version of server JS: `16` by default, `22` available. |
| `lua54` | Deprecated: every Lua script now runs on Lua 5.4. |

## Ejemplo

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

<small>Las descripciones técnicas están en inglés.</small>

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Consultado el 2026-12-13.</small>
