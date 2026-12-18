---
title: "Streaming et limites des assets"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 9
permalink: "/fr/fivem/tutorials/streaming.html"
description: "Le « streaming », c'est la façon dont FiveM envoie aux joueurs des fichiers de jeu personnalisés (modèles, textures, cartes, collisions) et les charge comme…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming et limites des assets

Le « streaming », c'est la façon dont FiveM envoie aux joueurs des fichiers de jeu personnalisés (modèles, textures, cartes, collisions) et les charge comme ceux du jeu. C'est simple à utiliser, mais les assets trop lourds sont la première cause de voitures invisibles, de textures manquantes et de longs téléchargements.

## Comment marche le dossier stream

- Chaque fichier du dossier `stream/` d'une ressource (sous-dossiers compris) est envoyé aux clients et enregistré auprès du jeu. Aucune ligne de manifeste n'est nécessaire.
- Sur FiveM pour GTAV Enhanced, un dossier `stream_enhanced/` est chargé **à la place** de `stream/` quand il existe. Une ressource peut fournir les deux pour viser Legacy et Enhanced.
- Les fichiers sont reconnus **par leur nom**. Deux ressources qui streament `police.yft` se battent : la dernière démarrée gagne. Un fichier nommé comme un fichier du jeu le remplace.
- Les fichiers de données (`.meta`) ne sont pas streamés : déclarez-les avec `files` et `data_file` (voir [Ajouter des véhicules](vehicles.md)).

| Extension | Contenu |
|---|---|
| `.yft` | Modèle à fragments (véhicules, objets cassables) |
| `.ydr` | Modèle drawable (props) |
| `.ydd` | Dictionnaire de drawables (vêtements, parties de ped) |
| `.ytd` | Dictionnaire de textures |
| `.ybn` | Collision |
| `.ymap` / `.ytyp` | Placement / archétypes de carte |
| `.ymt` | Données de variation des peds (vêtements) |
| `.ypt` | Effets de particules |

## 1. Surveiller les avertissements de taille

Au démarrage d'une ressource, la console du serveur contrôle chaque asset streamé. Au-delà d'une taille, elle affiche un avertissement comme :

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Attention :** Traitez chaque avertissement comme un bug. La cible de la communauté est **moins de 16 Mio de mémoire physique par asset** ; les avertissements montent d'un cran au-delà de 32 et 48 Mio. Ces seuils viennent de tests de la communauté, pas d'un tableau officiel de Cfx.

## 2. Optimiser les textures

Les textures (`.ytd`) sont presque toujours en cause : une seule texture 4096×4096 pèse plus qu'une voiture entière bien faite.

1. Ouvrez le `.ytd` dans un éditeur de textures ([Outils pour les assets](asset-tools.md) : CodeWalker ou OpenIV) et exportez les textures.
2. Réduisez les grandes : 4096 → 2048 ou 1024 ne se voit pas en jeu sur la plupart des surfaces. Gardez des tailles en puissances de deux (512, 1024, 2048).
3. Enregistrez en formats DXT compressés : DXT1 (BC1) sans transparence, DXT5 (BC3) avec transparence. Les formats non compressés (A8R8G8B8) sont quatre à huit fois plus gros.
4. Générez les mipmaps, sinon la texture scintille au loin et coûte plus de mémoire.
5. Réimportez dans le `.ytd` et revérifiez la console.

{: .tip }
**Astuce :** Corrigez une fois le pack source plutôt que chaque serveur : si vous vendez ou partagez des assets, livrez-les déjà sous 16 Mio.

## 3. Garder des téléchargements raisonnables

- Chaque joueur télécharge tout ce que vous streamez à sa première connexion, et à nouveau après chaque changement. Retirez ce que vous n'utilisez pas.
- Regroupez les petits fichiers dans quelques ressources plutôt que des centaines de minuscules.
- Les joueurs qui manquent de mémoire peuvent baisser `str_maxVehicleTextureRes` (console client, `1024` par défaut) pour limiter les textures de véhicules, au prix de la qualité.

## 4. Legacy et Enhanced

Les assets faits pour GTA V Legacy (Gen8) doivent être convertis pour FiveM pour GTAV Enhanced (Gen9). **Alchemist** de Cfx (Windows 11, depuis le [Cfx Portal](https://portal.cfx.re/)) convertit un dossier d'assets Legacy et peut aussi nettoyer (« refine ») des assets Legacy faits avec de vieux outils. Mettez les fichiers convertis dans `stream_enhanced/`.

## Dépannage

| Problème | Solution |
|---|---|
| Voiture ou prop invisible, ou seulement en basse définition | Asset trop lourd : réduisez ses textures. |
| Textures qui apparaissent et disparaissent en roulant | Trop de mémoire streamée autour du joueur : optimisez d'abord les plus gros `.ytd`. |
| Deux modèles différents pour le même nom | Deux ressources streament un fichier du même nom : renommez ou retirez-en un. |
| Changements invisibles | `refresh`, redémarrez la ressource et reconnectez-vous (les clients gardent les fichiers streamés en cache). |
| L'asset marche sur Legacy, pas sur Enhanced | Pas converti : passez-le dans Alchemist et utilisez `stream_enhanced/`. |

## Ensuite

- [Outils pour les assets](asset-tools.md).

<small>Sources: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Consulté le 2026-12-13.</small>
