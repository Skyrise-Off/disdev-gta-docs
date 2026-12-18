---
title: "Ajouter des vêtements"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 8
permalink: "/fr/fivem/tutorials/clothing.html"
description: "Les vêtements add-on ajoutent de nouvelles pièces aux personnages multijoueur (mp_m_freemode_01 pour les hommes, mp_f_freemode_01 pour les femmes) sans…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ajouter des vêtements

Les vêtements add-on ajoutent de nouvelles pièces aux personnages multijoueur (`mp_m_freemode_01` pour les hommes, `mp_f_freemode_01` pour les femmes) sans remplacer les vêtements du jeu. Les packs d'uniformes (souvent appelés packs « style EUP ») fonctionnent ainsi.

{: .warning }
**Attention :** N'utilisez que des packs que vous avez le droit d'utiliser. Beaucoup de packs d'uniformes ont les conditions de leurs auteurs ; ne streamez pas de contenu tiré de packs payants ou leakés.

## Comment un pack add-on est nommé

Chaque pack a un **nom de collection**, par exemple `mp_m_freemode_01_mypack`. Chaque fichier du pack commence par lui :

| Fichier | Rôle |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Liste des drawables et textures du pack pour le modèle homme |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 du composant `jbib` (hauts) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Texture `a` de ce drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Un accessoire (chapeaux : `p_head`) |
| `mp_m_freemode_01_mypack.meta` (facultatif) | Données de boutique (`SHOP_PED_APPAREL_META_FILE`) |

Le même ensemble existe avec `mp_f_freemode_01` pour le modèle femme. Les noms sont tout en minuscules.

## 1. Construire la ressource

Des outils comme grzyClothTool ou durty-cloth-tool génèrent toute la ressource à partir de vos modèles. Résultat typique :

```text
resources/[clothing]/mypack/
├── fxmanifest.lua
├── stream/
│   ├── mp_m_freemode_01_mypack.ymt
│   ├── mp_f_freemode_01_mypack.ymt
│   ├── male/          ← les sous-dossiers sont permis dans stream/
│   │   ├── mp_m_freemode_01_mypack^jbib_000_u.ydd
│   │   └── mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd
│   └── female/
│       └── …
└── mp_m_freemode_01_mypack.meta
```

```lua
fx_version 'cerulean'
game 'gta5'

files { 'mp_m_freemode_01_mypack.meta', 'mp_f_freemode_01_mypack.meta' }
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_m_freemode_01_mypack.meta'
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_f_freemode_01_mypack.meta'
```

{: .note }
**À savoir :** Les fichiers `.meta` ne servent qu'aux données de boutique (noms, prix, tenues utilisés par les magasins du jeu). Sans eux, les pièces sont quand même streamées et sélectionnables par index.

## 2. La démarrer

```cfg
ensure mypack
```

Démarrez les packs de vêtements avant la ressource de menu de vêtements. Reconnectez-vous pour les charger.

## 3. Connaître les limites

| Limite | Valeur (testée par la communauté, varie selon le build) |
|---|---|
| Drawables par composant, par `.ymt` | 128 (`000` à `127`) ; découpez les grands ensembles en plusieurs packs |
| Textures par drawable | 26 (`a` à `z`) |
| Fichiers `.ymt` par genre | environ 80 à 100 au total, jeu compris ; trop font planter `SetPlayerModel` |
| Accessoires dans tout le jeu, par genre | environ 255 (jeu et add-ons ensemble) |

{: .tip }
**Astuce :** Fusionnez les petits packs en quelques gros avec un outil de vêtements : le nombre de fichiers `.ymt` est la limite que les serveurs atteignent en premier.

## 4. Enregistrer les vêtements correctement dans les scripts

Chaque mise à jour du jeu ajoute des collections officielles **avant** les collections personnalisées : l'index global d'une pièce add-on change donc après un changement de [build](../basics/sv-enforcegamebuild.md). Enregistrez une pièce sous la forme **nom de collection + index local** avec les natives par collection (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), et les tenues survivent aux mises à jour.

## Dépannage

| Problème | Solution |
|---|---|
| Les pièces n'apparaissent pas dans le menu | Pack non démarré, noms différents du nom de collection du `.ymt`, ou menu qui garde d'anciens nombres en cache : redémarrez-le. |
| Plantage en changeant le modèle du joueur | Trop de fichiers `.ymt` par genre : fusionnez des packs. |
| Parties du corps invisibles ou trous | La pièce masque une peau qu'elle ne devrait pas, ou mauvaise variante `_u`/`_r` ; corrigez dans l'outil. |
| Mauvaises pièces après un changement de build | Les index globaux ont bougé : enregistrez par collection (étape 4). |
| Textures floues ou absentes | `.ytd` trop lourd : voir [Streaming et limites des assets](streaming.md). |

## Ensuite

- [Streaming et limites des assets](streaming.md).

<small>Sources: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Consulté le 2026-12-13.</small>
