---
title: "fxmanifest.lua"
parent: "Noțiuni de bază FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/ro/fivem/basics/fxmanifest.html"
description: "Documentație pentru dezvoltatorii de scripturi FiveM și moduri GTA despre jocurile GTA, începând cu GTA V (fapte și linkuri; neafiliat cu Rockstar Games)."
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Câmp | Sens |
|---|---|
| `fx_version` | Versiunea manifestului: `cerulean` (actuală; NUI în context securizat, callback-uri NUI prin `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) sau `common` (doar API-urile CitizenFX). |
| `author / description / version` | Metadate libere; orice altă cheie se poate adăuga la fel. |
| `client_script(s)` | Fișiere rulate pe client. Extensia alege runtime-ul: `.lua`, `.js`, `.net.dll`. Funcționează și glob-urile (`client/*.lua`). |
| `server_script(s)` | Fișiere rulate pe server. |
| `shared_script(s)` | Fișiere rulate pe ambele părți (configurație, traduceri, `@ox_lib/init.lua`). |
| `file(s)` | Fișiere trimise clienților fără a fi rulate: fișiere NUI, JSON, fișiere de date. |
| `ui_page` | Pagina HTML a NUI (fișierul trebuie să fie și în `files`). |
| `dependency / dependencies` | Resurse care trebuie pornite mai întâi, plus constrângeri: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Această resursă o înlocuiește pe alta (de exemplu `provide 'mysql-async'`). |
| `data_file` | Fișier de date al jocului de un anumit tip: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Marchează o resursă de hartă (`this_is_a_map 'yes'`). |
| `loadscreen` | Ecran de încărcare HTML; `loadscreen_manual_shutdown 'yes'` îl păstrează până când scriptul îl închide. |
| `escrow_ignore` | Fișiere lăsate lizibile atunci când resursa trece prin Asset Escrow. |
| `server_only` | Clienții nu descarcă nimic din această resursă. |
| `node_version` | Versiunea Node.js pentru JS-ul de pe server: `16` implicit, `22` disponibilă. |
| `lua54` | Depășit: orice script Lua rulează acum pe Lua 5.4. |

## Exemplu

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

<small>Surse: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Consultat la 2026-12-13.</small>
