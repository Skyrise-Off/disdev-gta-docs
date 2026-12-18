---
title: "Concepts"
parent: "Guide du développeur"
grand_parent: "Lieux"
nav_order: 1
permalink: "/fr/gta-v/places/guide/concepts.html"
description: "Six mots reviennent dans chaque discussion sur les IPL ou les intérieurs : IPL, intérieur, entity set, MLO, ytyp et archetype. Les confondre est la première…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Concepts

Six mots reviennent dans chaque discussion sur les IPL ou les intérieurs : IPL, intérieur, entity set, MLO, ytyp et archetype. Les confondre est la première cause du « ça marche sur mon serveur mais pas sur le tien ». Cette page donne à chaque mot un sens précis, montre comment ils s'articulent, et se termine par les règles de version du jeu qui décident si un intérieur existe ou non.

> Uniquement des faits vérifiés. Tout ce que nous n'avons pas pu confirmer dans les données du jeu, la documentation de FiveM ou du code en fonctionnement est signalé **pas encore vérifié**.

## Le vocabulaire

| Mot | Ce que c'est | Comment y accéder depuis Lua |
|---|---|---|
| **IPL** | Un fichier de carte nommé que le jeu charge en streaming. Le charger ajoute (ou, pour les IPL de « retrait », enlève) du contenu de carte : le placement d'un intérieur, une façade, des props, une correction de LOD. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (client) |
| **Intérieur** | Un objet d'exécution que le jeu construit à partir d'une définition d'intérieur de carte. On y fait référence avec un **identifiant d'intérieur** entier (un handle). `0` signifie « aucun / dehors ». | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (client) |
| **Pièce** | Une subdivision d'un intérieur (salon, salle de bain). Les pièces ont un index et un hachage de nom au sein d'un intérieur. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Un groupe nommé de props, de murs ou de meubles qui appartient à un intérieur et peut être activé ou désactivé à l'exécution (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | « Map LOcation » : le format de fichier d'un intérieur qui a des pièces, des portails et sa propre collision. Les intérieurs de Rockstar sont des MLO ; ceux que l'on achète à des créateurs de cartes aussi. | On ne l'appelle pas ; on le charge en streaming (dossier `stream/` de la ressource) |
| **ytyp / archetype** | Un fichier `.ytyp` déclare des **archetypes** : les définitions (nom, modèle, drapeaux) que le jeu utilise pour construire les objets de carte, un MLO compris. Un placement de carte (`.ymap`, ou un IPL) pointe ensuite vers un archetype par son nom. | `GetInteriorLocationAndNamehash` renvoie le hachage du nom d'archetype d'un intérieur |

Le manuel des ressources de FiveM décrit la même relation entre ytyp et archetype du point de vue du créateur de carte : un ytyp est créé dans l'outil, des archetypes y sont ajoutés, et les entités placées choisissent un archetype par son nom ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Comment ils s'articulent

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

Le couple « nom d'IPL + nom d'archetype » ci-dessus vient de l'entrée `biker.clubhouse.1` du catalogue DisDev IPL (`mpbiker.json` : `ipls.base` et `archetype`), qui a été vérifiée dans le jeu. Les données de la liste d'IPL portent aussi le nom du MLO de chaque IPL de placement (notes de conception de DisDev IPL, §1, source D1).

## Identifiant d'intérieur et pièce

L'**identifiant d'intérieur** désigne l'intérieur entier. Une **pièce** n'existe que par rapport à un intérieur :

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Adapté de l'exemple de [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) et de `GetInteriorRoomName.md`.)

Les pièces comptent pour les effets au niveau d'une pièce, comme un modificateur de timecycle : `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` puis `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Ne jamais écrire un identifiant d'intérieur en dur.** La recherche de DisDev IPL a lu le code du chargeur le plus utilisé et y a trouvé des identifiants écrits comme littéraux (`interiorId = 246273`). Les identifiants dépendent de la version du jeu et de l'ordre de chargement, et le suivi des tickets du chargeur contient des signalements d'intérieurs cassés après de nouvelles versions du jeu (tickets 183 et 186 de ce projet). La cause probable est ces littéraux (notes de conception de DisDev IPL, §2.6 point 1 et §2.7 ; « probable », pas démontré). Il faut chercher l'identifiant à l'exécution avec `GetInteriorAtCoords(x, y, z)` et une coordonnée située à l'intérieur (voir la page 3).

## Pourquoi certains intérieurs existent sans aucun IPL

Tous les intérieurs ne sont pas activés par un IPL. Deux cas sont vérifiés :

1. **Les intérieurs qui font partie de la carte de base.** Les maisons des trois protagonistes, le garage du premier, et d'autres n'ont aucun IPL à demander. Dans le catalogue DisDev, ce sont des entrées avec une liste d'IPL vide (`"ipls": { "base": [], "byStyle": {} }`) et seulement un archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) dans `data/basegame.json`. Ils existent dès que le monde est chargé en streaming ; les entity sets qu'ils contiennent peuvent toujours être activés ou désactivés.
2. **Les intérieurs ajoutés par une ressource MLO personnalisée.** Une ressource de carte qui charge un `.ytyp` et un `.ymap` crée son intérieur sans aucun IPL (il ne figure pas dans la liste d'IPL du jeu). Voir la page 5 pour ce qui se passe quand un tel MLO se trouve à l'endroit où serait un intérieur du jeu.

À l'inverse, une entrée de catalogue peut n'avoir **aucun entity set** et n'être que des IPL (une façade, une enseigne, une correction de carte). Le code de DisDev gère ce cas en ne demandant pas de handle d'intérieur.

> **Pas encore vérifié :** la règle interne exacte qui décide quand le jeu instancie un intérieur à partir d'un placement (distance, priorité de streaming). Non documentée dans nos sources ; le comportement observé est décrit à la page 2.

## Exigences de version : `minBuild`, Legacy et Enhanced

Chaque DLC ajoute des intérieurs. Un serveur FiveM choisit la version du jeu avec laquelle les clients tournent via `sv_enforceGameBuild`, et « chaque version inclut tout le contenu et toutes les modifications des versions précédentes » ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Un intérieur introduit par un pack demande donc **au moins** la version de ce pack :

| `sv_enforceGameBuild` | Pack | Nom commercial |
|---|---|---|
| 1 | base | Jeu de base sans aucun DLC |
| 1604 | mpchristmas2018 | Arena War (et tous les packs précédents) |
| 2060 | mpsum | Summer Special (casino et contenu du braquage du casino inclus) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (pas de nom dans le tableau de FiveM) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Source : [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` liste aussi 3323 et 3788 parmi les valeurs possibles de FiveM ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), mais ce ne sont pas des choix de `sv_enforceGameBuild` dans ce tableau. La valeur 3717, vue dans certains exports de données et dans un commentaire du manifeste d'un chargeur, n'est pas une option de serveur (notes de conception de DisDev IPL, §3).

Comment lire la version dans un script :

| Côté | Appel | Résultat |
|---|---|---|
| Client | `GetGameBuildNumber()` | La version en cours. Comparer avec `>=` : il existe des versions internes supérieures aux versions publiques (notes de recherche de DisDev IPL, §3). |
| Serveur | `GetGameBuildNumber()` | Toujours `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Lire plutôt la convar : `GetConvarInt('sv_enforceGameBuild', 0)`, où `0` ou absente signifie la version par défaut de FiveM (1604 dans `shared/build.lua` de DisDev IPL). |

`GetConvarInt` est documenté dans [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy et Enhanced

FiveM pour GTA V Enhanced ne prend en charge que la dernière version (The Kortz Center Heist au moment de la rédaction) ; cette version est chargée par défaut, et `sv_enforceGameBuild 1` charge le jeu de base sans DLC. Les versions plus anciennes du tableau ne concernent que Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), « Gamebuilds » ; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Pour les intérieurs, cela signifie : sur Enhanced, tous les intérieurs de la dernière version sont disponibles, et une ressource peut livrer des fichiers streamés réservés à Enhanced dans un dossier `stream_enhanced` qui remplace `stream` chez les clients Enhanced (`legacy-vs-enhanced.md`, « stream_enhanced Folder »).

**Il n'existe pas de native officielle « ce client est-il Enhanced ? » dans nos sources.** DisDev IPL le détecte côté client en demandant si un modèle qui n'existe que dans le pack Enhanced est présent dans les données du jeu :

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` est documenté dans [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). Le serveur ne peut pas voir les fichiers de jeu du client : il suppose donc Legacy et laisse chaque client ignorer ce qu'il ne peut pas afficher.

> **Pas encore vérifié :** confirmer avec un vrai client Enhanced que `s95` reste la meilleure sonde sur la dernière version ; DisDev IPL n'a pas encore signalé d'intérieur réservé à Enhanced (notes de recherche de DisDev IPL, §4).

## Erreurs courantes

- **Traiter « intérieur » et « IPL » comme la même chose.** Un IPL peut n'être qu'une façade ou une correction ; un intérieur peut exister sans IPL.
- **Écrire en dur un identifiant d'intérieur** copié d'une liste de coordonnées ou d'un autre script. Le chercher à partir des coordonnées à l'exécution.
- **Demander un intérieur de DLC sur une version qui ne l'a pas.** Vérifier d'abord la version. `GetInteriorAtCoords` renvoie `0` quand il n'y a pas d'intérieur à ces coordonnées ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)) ; toujours tester `0` avant d'utiliser le handle.
- **Appeler `GetGameBuildNumber()` côté serveur** et en conclure « version 0 ».
- **Comparer la version avec `==`.** Utiliser `>=`.
- **Supposer qu'un MLO personnalisé et l'intérieur du jeu peuvent partager un même endroit.** Ils ne le peuvent pas ; voir la page 5.

## Sources

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Source de DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) et notes de conception de DisDev IPL
