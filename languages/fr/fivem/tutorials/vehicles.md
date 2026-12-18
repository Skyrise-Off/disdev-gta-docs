---
title: "Ajouter des véhicules"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 6
permalink: "/fr/fivem/tutorials/vehicles.html"
description: "Les véhicules personnalisés sont streamés par une ressource : les joueurs les téléchargent en se connectant. Il y en a deux sortes :"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ajouter des véhicules

Les véhicules personnalisés sont streamés par une ressource : les joueurs les téléchargent en se connectant. Il y en a deux sortes :

| Sorte | Effet | Fichiers |
|---|---|---|
| **Add-on** | Ajoute un nouveau modèle avec son propre nom d'apparition, à côté des véhicules du jeu | Modèles dans `stream/` **et** fichiers meta déclarés avec `data_file` |
| **Remplacement** | Change l'apparence d'un modèle du jeu existant (même nom, par exemple `police`) | Seulement les modèles dans `stream/`, nommés exactement comme l'original |

{: .tip }
**Astuce :** Préférez les add-ons : ils ne modifient pas les véhicules du jeu et se retirent sans effet de bord. Avant d'ajouter un modèle, vérifiez qu'il n'existe pas déjà dans le jeu avec notre [catalogue de véhicules](../../gta-v/vehicles/catalogue/index.md) ; un modèle récent demande peut-être juste un [build du jeu](../basics/sv-enforcegamebuild.md) plus haut.

## 1. Regarder les fichiers reçus

Un véhicule add-on arrive en général avec :

| Fichier | Rôle |
|---|---|
| `nom.yft`, `nom_hi.yft` | Modèle (normal et haute définition) |
| `nom.ytd` | Textures |
| `nom+hi.ytd` (facultatif) | Textures haute définition |
| `vehicles.meta` | Nom du modèle, nom de handling, classe, sons, disposition, roues |
| `carvariations.meta` | Combinaisons de couleurs, livrées, extras, kits |
| `handling.meta` | Comportement de conduite (vitesse, adhérence, masse) |
| `carcols.meta` (facultatif) | Kits de modification, sirènes et feux |
| `vehiclelayouts.meta` (facultatif) | Animations de sièges et de portes des véhicules inhabituels |

## 2. Construire la ressource

```text
resources/[vehicles]/myvehicle/
├── fxmanifest.lua
├── stream/
│   ├── myvehicle.yft
│   ├── myvehicle_hi.yft
│   └── myvehicle.ytd
└── data/
    ├── vehicles.meta
    ├── carvariations.meta
    ├── handling.meta
    └── carcols.meta
```

`fxmanifest.lua` :

```lua
fx_version 'cerulean'
game 'gta5'

files {
  'data/vehicles.meta',
  'data/carvariations.meta',
  'data/handling.meta',
  'data/carcols.meta',
}

data_file 'HANDLING_FILE' 'data/handling.meta'
data_file 'VEHICLE_METADATA_FILE' 'data/vehicles.meta'
data_file 'CARCOLS_FILE' 'data/carcols.meta'
data_file 'VEHICLE_VARIATION_FILE' 'data/carvariations.meta'
-- data_file 'VEHICLE_LAYOUTS_FILE' 'data/vehiclelayouts.meta'
```

{: .note }
**À savoir :** Chaque fichier cité dans `data_file` doit aussi figurer dans `files`, sinon les clients ne le reçoivent jamais. Le dossier `stream` n'a besoin d'aucune ligne : tout ce qu'il contient est streamé automatiquement.

Pour un **remplacement**, la ressource n'a besoin que de `fx_version`, `game` et du dossier `stream/` avec des fichiers nommés comme l'original (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. La démarrer

```cfg
ensure myvehicle
```

Puis `refresh` et `ensure myvehicle` dans la console, ou redémarrez le serveur. Reconnectez-vous pour charger le nouveau modèle.

## 4. Tester l'apparition

1. Trouvez le nom du modèle : la valeur `<modelName>` de `vehicles.meta` (pas le nom du fichier zip).
2. Faites-le apparaître avec la commande admin de votre framework (`/car myvehicle` sur ESX, QBCore et Qbox, avec les droits admin) ou un petit script de test :

```lua
RegisterCommand('testveh', function(_, args)
  local model = joaat(args[1] or 'myvehicle')
  if not IsModelInCdimage(model) or not IsModelAVehicle(model) then
    return print('Model not found: check the stream folder, the manifest and the game build')
  end
  RequestModel(model)
  while not HasModelLoaded(model) do Wait(0) end
  local ped = PlayerPedId()
  local veh = CreateVehicle(model, GetEntityCoords(ped), GetEntityHeading(ped), true, false)
  SetPedIntoVehicle(ped, veh, -1)
  SetModelAsNoLongerNeeded(model)
end, false)
```

3. Pour afficher un vrai nom au lieu de `NULL` ou `CARNOTFOUND`, ajoutez une entrée de texte côté client : `AddTextEntry('MYVEHICLE', 'My Vehicle')`, où la clé est le `<gameName>` de `vehicles.meta`.

## Dépannage

| Problème | Solution |
|---|---|
| « Model not found » / rien n'apparaît | Ressource non démarrée, fichiers hors de `stream/`, mauvais nom de modèle, ou modèle du jeu qui demande un [build](../basics/sv-enforcegamebuild.md) plus haut. |
| Véhicule invisible ou textures manquantes | Textures trop lourdes : voir [Streaming et limites des assets](streaming.md). |
| Se conduit comme une autre voiture | Le `handlingName` de `vehicles.meta` ne correspond à aucun `handlingName` de `handling.meta`, ou deux ressources définissent le même nom de handling. |
| Le nom affiche `NULL` | Ajoutez l'entrée de texte (étape 4.3). |
| Plantage du jeu quand la voiture apparaît | Modèle ou fichier meta cassé ; retirez les ressources une à une pour le trouver, et vérifiez que les ID de kit de `carcols.meta` sont uniques. |
| Deux packs se disputent la même voiture | Deux ressources streament le même nom de fichier : gardez-en une. |

## Ensuite

- [Streaming et limites des assets](streaming.md).

<small>Sources: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Consulté le 2026-12-13.</small>
