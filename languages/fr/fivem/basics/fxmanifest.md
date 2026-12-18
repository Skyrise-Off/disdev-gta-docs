---
title: "fxmanifest.lua"
parent: "Bases de FiveM"
grand_parent: "FiveM"
nav_order: 2
permalink: "/fr/fivem/basics/fxmanifest.html"
description: "Documentation pour les développeurs de scripts FiveM et de mods GTA, sur les jeux GTA, en commençant par GTA V (faits et liens ; non affilié à Rockstar Games)."
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Champ | Sens |
|---|---|
| `fx_version` | Version du manifeste : `cerulean` (actuelle ; NUI en contexte sécurisé, callbacks NUI en `https://`), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) ou `common` (API CitizenFX seulement). |
| `author / description / version` | Métadonnées libres ; toute autre clé peut s'ajouter de la même façon. |
| `client_script(s)` | Fichiers exécutés côté client. L'extension choisit le runtime : `.lua`, `.js`, `.net.dll`. Les jokers marchent (`client/*.lua`). |
| `server_script(s)` | Fichiers exécutés côté serveur. |
| `shared_script(s)` | Fichiers exécutés des deux côtés (config, traductions, `@ox_lib/init.lua`). |
| `file(s)` | Fichiers envoyés aux clients sans les exécuter : fichiers NUI, JSON, fichiers de données. |
| `ui_page` | Page HTML de la NUI (le fichier doit aussi être dans `files`). |
| `dependency / dependencies` | Ressources à démarrer avant, et contraintes : `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<nom>`. |
| `provide` | Cette ressource en remplace une autre (par exemple `provide 'mysql-async'`). |
| `data_file` | Fichier de données du jeu d'un type donné : `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Marque une ressource de carte (`this_is_a_map 'yes'`). |
| `loadscreen` | Écran de chargement HTML ; `loadscreen_manual_shutdown 'yes'` le garde jusqu'à ce que le script le ferme. |
| `escrow_ignore` | Fichiers laissés lisibles quand la ressource passe par l'Asset Escrow. |
| `server_only` | Les clients ne téléchargent rien de cette ressource. |
| `node_version` | Version de Node.js du JS serveur : `16` par défaut, `22` disponible. |
| `lua54` | Obsolète : tous les scripts Lua tournent désormais en Lua 5.4. |

## Exemple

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

<small>Sources: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Consulté le 2026-12-13.</small>
