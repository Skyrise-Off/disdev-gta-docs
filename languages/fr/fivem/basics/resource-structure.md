---
title: "Structure d'une ressource"
parent: "Bases de FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/fr/fivem/basics/resource-structure.html"
description: "Une ressource est un dossier de resources/ qui contient un fxmanifest.lua. Le serveur peut la démarrer, l'arrêter et la redémarrer à tout moment. Les…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Structure d'une ressource

Une ressource est un dossier de `resources/` qui contient un `fxmanifest.lua`. Le serveur peut la démarrer, l'arrêter et la redémarrer à tout moment. Les dossiers entre crochets, comme `[gameplay]`, sont des catégories : `ensure [gameplay]` démarre tout ce qu'ils contiennent.

- **Scripts client** : ils tournent dans le jeu de chaque joueur (affichage, touches, NUI, natives qui agissent sur le monde local).
- **Scripts serveur** : ils tournent une fois sur le serveur (base de données, argent, objets, permissions). Le serveur doit vérifier tout ce qu'envoie un client.
- **Scripts partagés** : ils tournent des deux côtés (configuration, traductions, constantes).

Client et serveur se parlent par events (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), par callbacks (`lib.callback` d'ox_lib ou ceux du framework) et partagent un état avec les state bags. Les ressources s'appellent entre elles par exports.

Runtimes : **Lua** (CfxLua, Lua 5.4 avec vecteurs, quaternions et hash entre accents graves comme `` `adder` ``), **JavaScript** (ES2017 côté client ; Node.js 16 côté serveur, ou 22 avec `node_version '22'`) et **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Sources: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Consulté le 2026-12-13.</small>
