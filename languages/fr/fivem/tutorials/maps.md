---
title: "Ajouter des cartes et des MLO"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 7
permalink: "/fr/fivem/tutorials/maps.html"
description: "Les cartes modifient le monde : nouveaux bâtiments, props, routes, ou MLO (intérieurs personnalisés où l'on peut entrer). Comme les véhicules, ce sont des…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ajouter des cartes et des MLO

Les cartes modifient le monde : nouveaux bâtiments, props, routes, ou **MLO** (intérieurs personnalisés où l'on peut entrer). Comme les véhicules, ce sont des ressources avec un dossier `stream`.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `.ymap` | Placement : quels objets vont où, entités, distances de LOD, zones de timecycle |
| `.ytyp` | Archétypes : définition des objets, et de l'intérieur (pièces, portails) pour un MLO |
| `.ydr` / `.ydd` / `.yft` | Modèles |
| `.ytd` | Textures |
| `.ybn` | Collisions (sans elles, on tombe à travers le sol) |
| `.ymf` (facultatif) | Manifeste des dépendances de la carte, souvent `_manifest.ymf` |

{: .note }
**À savoir :** FiveM lit aussi les `.ymap` et `.ytyp` enregistrés en XML brut, tant que le fichier s'appelle `nom.ymap` (sans `.xml` à la fin). C'est l'analyseur du jeu qui les lit : le comportement peut différer un peu de CodeWalker.

## 1. Construire la ressource

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

La plupart des cartes n'ont besoin de rien d'autre : les `.ytyp` de `stream/` se chargent automatiquement. Certains packs demandent une ligne explicite comme `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'` : suivez le manifeste de l'auteur.

## 2. La démarrer

```cfg
ensure bob74_ipl     # si vous l'utilisez (voir plus bas)
ensure mymap
```

Une ressource de carte n'a qu'à démarrer ; les joueurs doivent se reconnecter pour voir les changements faits pendant qu'ils étaient sur le serveur.

## 3. IPL et intérieurs du jeu

Beaucoup d'intérieurs de GTA V (appartements, bureaux, bunkers, boîtes de nuit, North Yankton…) ne sont pas chargés par défaut. Ce sont des **IPL**, chargés avec `RequestIpl` (liste et code de chargement dans nos [pages IPL](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) charge les morceaux manquants de la carte et permet de personnaliser de nombreux intérieurs du mode histoire et d'Online depuis vos propres ressources :

1. Téléchargez la dernière release et copiez le dossier `bob74_ipl` dans `resources/`.
2. Ajoutez `ensure bob74_ipl` dans `server.cfg`, avant les cartes qui modifient les mêmes lieux.

{: .warning }
**Attention :** Un MLO placé là où se trouve déjà un intérieur du jeu ou un IPL donne des trous, du scintillement ou des murs en double. Lisez le README du MLO : il dit souvent quel IPL désactiver (avec `RemoveIpl`) ou quelle option de bob74_ipl couper.

## 4. Vérifier en jeu

1. Allez sur place (`/tp x y z` avec vos outils admin, ou un point GPS).
2. Entrez : les murs doivent être solides, lumières et sons cohérents.
3. Surveillez F8 pour les avertissements de streaming.

## Dépannage

| Problème | Solution |
|---|---|
| Carte invisible | Ressource non démarrée, fichiers hors de `stream/`, ou `this_is_a_map` absent pour une carte qui en a besoin. |
| On tombe à travers le sol | Collision `.ybn` absente ou non chargée ; téléchargez le pack complet. |
| Bâtiments qui scintillent ou en double | Deux cartes modifient le même lieu, ou le bâtiment d'origine est toujours là : retirez-en une, ou l'IPL en conflit. |
| Intérieur sombre ou vide | L'intérieur du jeu demande son IPL ou ses entity sets : chargez-les avec bob74_ipl ou `RequestIpl`. |
| Textures floues ou absentes près de la carte | Textures trop lourdes : voir [Streaming et limites des assets](streaming.md). |
| Une carte d'une mise à jour récente manque | Le [build du jeu](../basics/sv-enforcegamebuild.md) est trop bas. |

## Ensuite

- [Outils pour les assets](asset-tools.md) pour modifier ou créer des cartes (CodeWalker, Blender avec Sollumz).

<small>Sources: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Consulté le 2026-12-13.</small>
