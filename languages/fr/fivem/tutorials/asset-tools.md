---
title: "Outils pour les assets"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 10
permalink: "/fr/fivem/tutorials/asset-tools.html"
description: "Les programmes que la communauté utilise pour ouvrir, modifier et créer des assets de GTA V, et à quoi sert chacun. D'autres liens dans Outils de développement."
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Outils pour les assets

Les programmes que la communauté utilise pour ouvrir, modifier et créer des assets de GTA V, et à quoi sert chacun. D'autres liens dans [Outils de développement](../tools.md).

| Outil | À utiliser pour | Prix, licence |
|---|---|---|
| **CodeWalker** | Explorer les fichiers du jeu (RPF Explorer), voir et modifier la carte en 3D, placer des props, modifier `.ymap`/`.ytyp`, voir et modifier les textures, exporter et importer en XML | Gratuit, open source (GitHub) ; versions et nametables sur son Discord |
| **OpenIV** | Parcourir et extraire les archives du jeu, voir modèles et textures, modifier les `.ytd` et fichiers meta | Téléchargement gratuit, code fermé ; dernière version 4.1 (janvier 2022) |
| **Blender + Sollumz** | Créer ou modifier des modèles (véhicules, props, MLO, vêtements), des collisions et des LOD, et les exporter aux formats de GTA | Gratuits tous les deux ; Blender sous GPL, Sollumz est un add-on Blender open source (GitHub) |
| **Alchemist** (Cfx) | Convertir des assets Legacy pour FiveM pour GTAV Enhanced, et corriger (« refine ») de vieux assets Legacy | Gratuit, Windows 11, depuis le Cfx Portal |
| **Catalyst** (Cfx) | Créer des effets de particules (`.ypt`) en graphe de nœuds avec aperçu en direct, pour Legacy et Enhanced | Par Cfx |
| **Outils de vêtements** (grzyClothTool, durty-cloth-tool) | Construire des packs de vêtements add-on et leur `.ymt` | Outils de la communauté ; lisez chaque licence |

## Préparer un espace de travail (manuel des assets de Cfx, partie 1)

1. **CodeWalker :** téléchargez la dernière version sur son Discord (`#releases`), extrayez-la, lancez *CodeWalker RPF Explorer*, indiquez votre dossier GTA V et activez *Options → Start in Edit Mode*. Téléchargez le `nametables.rpf` à jour qu'il indique, pour que les noms d'assets s'affichent.
2. **Blender :** installez la version actuelle depuis [blender.org](https://www.blender.org/download/).
3. **Sollumz :** téléchargez `Sollumz.zip` dans les [releases](https://github.com/Sollumz/Sollumz/releases), puis dans Blender *Edit → Preferences → Get Extensions → Install from Disk*. Acceptez la bibliothèque native facultative quand elle est proposée : elle permet l'import et l'export binaires directs.

{: .warning }
**Attention :** Travaillez sur des copies. Ne modifiez jamais les archives RPF de l'installation de GTA V avec laquelle vous jouez à FiveM : FiveM streame vos changements depuis les ressources, et une installation modifiée peut casser ou être signalée. Exportez ce dont vous avez besoin, modifiez-le et mettez le résultat dans le dossier `stream/` d'une ressource.

{: .note }
**À savoir :** OpenIV et CodeWalker lisent les fichiers du jeu pour vous ; les assets extraits appartiennent toujours à Rockstar Games. Partagez vos propres créations, pas les fichiers du jeu.

## Quel outil pour quelle tâche

| Tâche | Outil |
|---|---|
| Trouver le nom et la position d'un prop | CodeWalker (vue du monde, sélection) |
| Réduire une texture trop lourde | Éditeur de textures de CodeWalker ou d'OpenIV (voir [Streaming et limites des assets](streaming.md)) |
| Déplacer ou ajouter des objets sur la carte | CodeWalker (édition de ymap), puis enregistrer le `.ymap` dans une ressource |
| Construire un MLO ou un nouveau modèle | Blender + Sollumz, puis CodeWalker pour le placer |
| Faire un pack de vêtements | Blender + Sollumz pour les modèles, un outil de vêtements pour le pack |
| Faire tourner des assets Legacy sur Enhanced | Alchemist |

## Ensuite

- [Ajouter des cartes et des MLO](maps.md), [Ajouter des véhicules](vehicles.md), [Ajouter des vêtements](clothing.md).

<small>Sources: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Consulté le 2026-12-13.</small>
