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
| `fx_version` | Versión del manifiesto: `cerulean` (actual; NUI en contexto seguro, callbacks NUI por `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) o `common` (solo APIs de CitizenFX). |
| `author / description / version` | Metadatos libres; se puede añadir cualquier otra clave de la misma forma. |
| `client_script(s)` | Archivos que se ejecutan en el cliente. La extensión decide el entorno: `.lua`, `.js`, `.net.dll`. Se admiten globs (`client/*.lua`). |
| `server_script(s)` | Archivos que se ejecutan en el servidor. |
| `shared_script(s)` | Archivos que se ejecutan en ambos lados (configuración, idiomas, `@ox_lib/init.lua`). |
| `file(s)` | Archivos que se envían a los clientes sin ejecutarse: archivos NUI, JSON, archivos de datos. |
| `ui_page` | Página HTML de la NUI (el archivo también debe estar en `files`). |
| `dependency / dependencies` | Recursos que deben iniciarse antes, y restricciones: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Este recurso sustituye a otro (por ejemplo `provide 'mysql-async'`). |
| `data_file` | Archivo de datos del juego de un tipo concreto: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Marca un recurso de mapa (`this_is_a_map 'yes'`). |
| `loadscreen` | Pantalla de carga en HTML; `loadscreen_manual_shutdown 'yes'` la mantiene hasta que el script la cierra. |
| `escrow_ignore` | Archivos que quedan legibles cuando el recurso pasa por Asset Escrow. |
| `server_only` | Los clientes no descargan nada de este recurso. |
| `node_version` | Versión de Node.js del JS de servidor: `16` por defecto, `22` disponible. |
| `lua54` | Obsoleto: ahora todos los scripts Lua se ejecutan en Lua 5.4. |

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

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Consultado el 2026-12-13.</small>
