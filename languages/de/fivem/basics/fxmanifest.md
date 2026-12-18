---
title: "fxmanifest.lua"
parent: "FiveM-Grundlagen"
grand_parent: "FiveM"
nav_order: 2
permalink: "/de/fivem/basics/fxmanifest.html"
description: "Dokumentation für Entwickler von FiveM-Skripten und GTA-Mods über die GTA-Spiele, beginnend mit GTA V (Fakten und Links; nicht mit Rockstar Games verbunden)."
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Feld | Bedeutung |
|---|---|
| `fx_version` | Manifest-Version: `cerulean` (aktuell; NUI in einem sicheren Kontext, NUI-Callbacks über `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) oder `common` (nur CitizenFX-APIs). |
| `author / description / version` | Freie Metadaten; weitere Schlüssel lassen sich genauso ergänzen. |
| `client_script(s)` | Dateien, die auf dem Client laufen. Die Endung bestimmt die Laufzeit: `.lua`, `.js`, `.net.dll`. Globs funktionieren (`client/*.lua`). |
| `server_script(s)` | Dateien, die auf dem Server laufen. |
| `shared_script(s)` | Dateien, die auf beiden Seiten laufen (Config, Locales, `@ox_lib/init.lua`). |
| `file(s)` | Dateien, die an Clients gesendet, aber nicht ausgeführt werden: NUI-Dateien, JSON, Datendateien. |
| `ui_page` | HTML-Seite der NUI (die Datei muss auch in `files` stehen). |
| `dependency / dependencies` | Resources, die zuerst starten müssen, und Bedingungen: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Diese Resource ersetzt eine andere (zum Beispiel `provide 'mysql-async'`). |
| `data_file` | Spieldatendatei eines bestimmten Typs: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Kennzeichnet eine Map-Resource (`this_is_a_map 'yes'`). |
| `loadscreen` | HTML-Ladebildschirm; `loadscreen_manual_shutdown 'yes'` hält ihn, bis das Script ihn schließt. |
| `escrow_ignore` | Dateien, die lesbar bleiben, wenn die Resource durch Asset Escrow läuft. |
| `server_only` | Clients laden nichts aus dieser Resource herunter. |
| `node_version` | Node.js-Version für Server-JS: standardmäßig `16`, `22` verfügbar. |
| `lua54` | Veraltet: Jedes Lua-Script läuft inzwischen auf Lua 5.4. |

## Beispiel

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

<small>Quellen: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Abgerufen am 2026-12-13.</small>
