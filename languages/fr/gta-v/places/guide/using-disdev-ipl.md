---
title: "Utiliser DisDev IPL"
parent: "Guide du développeur"
grand_parent: "Lieux"
nav_order: 7
permalink: "/fr/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL est une ressource autonome (sans framework, sans dépendance) qui charge les intérieurs et états de carte de GTA V et de GTA Online à partir d'un…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Utiliser DisDev IPL

DisDev IPL est une ressource autonome (sans framework, sans dépendance) qui charge les intérieurs et états de carte de GTA V et de GTA Online à partir d'un catalogue, synchronise depuis le serveur les choix de style, et expose un petit ensemble d'exports. Pour ne pas avoir à écrire soi-même le chargement, l'ordre, la détection de conflits et la synchronisation décrits aux pages 2 à 6, il suffit de lui demander de faire le travail. Elle est sous licence MIT.

Cette page est une référence rapide. La liste complète des intérieurs, ainsi que les styles et coordonnées de chacun, se trouvent dans la documentation du dépôt de DisDev IPL.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Elle ne fournit aucun fichier du jeu : chaque IPL, intérieur et entity set est chargé par son nom depuis le jeu du joueur. Elle n'est pas affiliée à Rockstar Games ni à Take-Two Interactive, et n'est pas approuvée par eux.

## Installation

1. Placer le dossier `disdev-ipl` dans `resources`.
2. Ajouter `ensure disdev-ipl` à `server.cfg`, **après avoir arrêté tout autre chargeur d'IPL** (page 5).
3. Démarrer le serveur. La console affiche une ligne, par exemple `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Rien d'autre n'est nécessaire. Le `config.lua` facultatif contient les groupes à charger (`world`, `online`, `northyankton`, `cayoperico`), les choix par intérieur, une liste d'intérieurs jamais touchés, la persistance et les enseignes. Une commande de la console du serveur, `ipl`, change les styles pour tout le monde et les conserve après un redémarrage (ACE `command.ipl`).

## Identifiants d'intérieur

Les intérieurs sont désignés par un identifiant de type chaîne issu du catalogue, comme `executive.office.arcadius` ou `biker.clubhouse.1`. Les lister depuis le code :

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Exports serveur

| Export | Renvoie |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, ou `false, reason, detail` |
| `GetStyle(id)` | les choix effectifs, ou `nil, reason` |
| `ResetStyle(id)` | `true`, ou `false, reason` |
| `SetEnabled(id, state)` | `true`, ou `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, ou `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, ou `false, reason, detail` (un `choices` à nil efface la vue) |
| `ListInteriors(filter?)` | liste de `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | l'entrée du catalogue plus l'état actuel, ou `nil, reason` |

`choices` accepte les champs `style`, `tint`, `tints`, `variants`, `options` et `sign` (tout autre champ est refusé). `options` est `{ name = boolean }` avec les noms d'options de l'entrée du catalogue de l'intérieur (pour le bureau Arcadius : `chairs`, `booze`, `cash_01` à `cash_24`, `swag_art`...). `sign` est du texte brut sur les intérieurs qui ont une enseigne. `opts.persist = false` garde un changement hors de l'état sauvegardé.

Raisons renvoyées en cas d'échec : `unknown_interior`, `invalid_choice`, `needs_build` (le détail est la version nécessaire), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Comportement à connaître :

- Chaque appel est validé ; un appel invalide ne change rien.
- Un appel effectué avant que la ressource soit prête est mis en file d'attente et renvoie `true, 'queued'` (la file est bornée).
- L'évènement serveur local `disdev-ipl:ready` est déclenché quand l'état est prêt, après chaque démarrage de la ressource.
- Un appel qui ne change rien est ignoré ; les vrais changements sont publiés au plus une fois toutes les 250 ms.
- **Si un joueur peut déclencher l'un des appels** (un bouton, un menu), le limiter de son côté, par exemple un appel par joueur toutes les quelques secondes. Chaque vrai changement atteint tous les joueurs.
- Un texte d'enseigne est du texte brut : `~`, `<` et `>` (codes de mise en forme du jeu) sont refusés.

## Exports client

Locaux au joueur.

| Export | Rôle |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Aperçu local, retiré quand le joueur quitte l'intérieur (32 au plus en même temps) |
| `GetActive(id)` | Choix effectifs sur ce client, ou `nil, reason` |
| `IsReady(id)` | `true` une fois l'intérieur chargé et configuré |
| `OnReady(id, cb)` | Appelle `cb(interiorHandle)` une fois, quand l'intérieur est chargé et configuré |
| `GetInteriorAt(coords)` | Identifiant de catalogue de l'intérieur géré à ces coordonnées, ou `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | N'importe quel IPL du jeu par son nom, avec la vérification de version quand elle est connue |
| `ListInteriors(filter?)` / `GetInterior(id)` | Comme sur le serveur, disponibilité vérifiée par rapport au jeu de ce client |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

L'évènement client local `disdev-ipl:applied` (`id`, `choices`) est déclenché à l'entrée et après chaque vrai changement, pour que les scripts qui placent des objets ne les refassent pas pour rien.

## Quand l'utiliser, et quand ne pas le faire

L'utiliser pour obtenir des intérieurs stylés et synchronisés sans écrire la logique de chargement. Écrire la sienne si un seul IPL sur une seule version suffit et que zéro dépendance supplémentaire est voulu : les pages 2 et 3 suffisent. Dans les deux cas, n'exécuter **qu'un seul** chargeur d'IPL (page 5).

## Erreurs courantes

- **Exécuter DisDev IPL avec un autre chargeur d'IPL.** Il avertit mais n'arrête pas l'autre.
- **Appeler `SetStyle` dans une boucle** ou depuis un évènement déclenché par un client sans limite de son côté.
- **Placer des props avant `OnReady`** (l'intérieur peut ne pas être encore chargé).
- **Supposer que l'intérieur existe sur toutes les versions.** Vérifier `available` / `reason` dans `ListInteriors` ou `GetInterior`.
- **Écrire en dur des identifiants d'un autre chargeur.** Utiliser les identifiants du catalogue.

## Sources

Source de DisDev IPL : `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
