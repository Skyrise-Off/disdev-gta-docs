---
title: "fxmanifest.lua"
parent: "FiveM alapok"
grand_parent: "FiveM"
nav_order: 2
permalink: "/hu/fivem/basics/fxmanifest.html"
description: "Dokumentáció FiveM-szkriptek és GTA-modok fejlesztőinek a GTA-játékokról, a GTA V-tel kezdve (tények és linkek; nem kapcsolódik a Rockstar Games-hez)."
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Mező | Jelentés |
|---|---|
| `fx_version` | A manifest verziója: `cerulean` (jelenlegi; NUI biztonságos kontextusban, NUI callbackek `https://`-en keresztül), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) vagy `common` (csak CitizenFX API-k). |
| `author / description / version` | Szabad metaadatok; bármilyen más kulcs ugyanígy hozzáadható. |
| `client_script(s)` | A kliensen futtatott fájlok. A kiterjesztés dönti el a futtatókörnyezetet: `.lua`, `.js`, `.net.dll`. A glob minták működnek (`client/*.lua`). |
| `server_script(s)` | A szerveren futtatott fájlok. |
| `shared_script(s)` | Mindkét oldalon futtatott fájlok (konfiguráció, locale-ok, `@ox_lib/init.lua`). |
| `file(s)` | A klienseknek elküldött, de nem futtatott fájlok: NUI-fájlok, JSON, adatfájlok. |
| `ui_page` | A NUI HTML-oldala (a fájlnak a `files` között is szerepelnie kell). |
| `dependency / dependencies` | Resource-ok, amelyeknek előbb el kell indulniuk, valamint megkötések: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Ez a resource egy másikat helyettesít (például `provide 'mysql-async'`). |
| `data_file` | Adott típusú játékadat-fájl: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Térkép-resource jelölése (`this_is_a_map 'yes'`). |
| `loadscreen` | HTML betöltőképernyő; a `loadscreen_manual_shutdown 'yes'` addig megtartja, amíg a script be nem zárja. |
| `escrow_ignore` | Olvasható marad az a fájl, amely az Asset Escrow-n megy keresztül. |
| `server_only` | A kliensek semmit sem töltenek le ebből a resource-ból. |
| `node_version` | A szerveroldali JS Node.js-verziója: alapértelmezés szerint `16`, a `22` is elérhető. |
| `lua54` | Elavult: minden Lua script már Lua 5.4-en fut. |

## Példa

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

<small>Források: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Megtekintve: 2026-12-13.</small>
