---
title: "Charger et retirer des IPL"
parent: "Guide du développeur"
grand_parent: "Lieux"
nav_order: 2
permalink: "/fr/gta-v/places/guide/loading-ipls.html"
description: "Un IPL se charge par son nom, côté client, avec trois natives. Le plus difficile n'est pas dans les appels : c'est de savoir quels IPL vont ensemble,…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Charger et retirer des IPL

Un IPL se charge par son nom, côté client, avec trois natives. Le plus difficile n'est pas dans les appels : c'est de savoir quels IPL vont ensemble, lesquels il faut retirer, et comment éviter que plusieurs scripts s'annulent mutuellement. Cette page couvre les natives, l'ordre, les IPL de « retrait » qui empêchent les anciens bâtiments d'apparaître en transparence, et ce que nous apprennent les scripts du jeu.

## Les trois natives

| Native | Signature | Côté | Fichier |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Le côté (client uniquement) vient du tableau des natives de la recherche DisDev IPL, vérifié dans la base de données des natives (notes de conception de DisDev IPL, §5 ; la base de données des natives). Les pages de `natives-gta` ne donnent que les noms et un exemple : le comportement décrit ci-dessous est donc celui des chargeurs en fonctionnement.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

Le nom d'IPL ci-dessus est le style « riche » du bureau Arcadius dans `data/mpexecutive.json` de DisDev IPL.

Ce que les natives ne font **pas** :

- La liste des IPL ne figure pas dans la documentation : les noms viennent d'exports de données. DisDev IPL fournit 895 noms d'IPL adressables (notes de conception de DisDev IPL, §7.6) dans son catalogue.
- L'IPL n'existe que si le jeu du joueur a le DLC. Sur une version plus ancienne, la demande ne fait rien d'utile : il faut donc la conditionner à la version (page 1).
- Les deux chargeurs que nous avons lus appellent `RequestIpl` pour chaque IPL nécessaire au démarrage du client, puis laissent le jeu les charger selon la distance. Le commentaire de DisDev IPL : « requested for every enabled interior at start and after each change (the game streams them by distance) » (`client/apply.lua`).

## Ordre et dépendances

Les natives prennent un nom à la fois et n'offrent aucune garantie d'ordre entre le placement de l'intérieur et la façade. Ce que fait le code que nous avons lu :

1. **Demander tous les IPL de l'état voulu en une seule passe** (une table de noms), puis laisser le jeu les charger. Aucun `Wait` entre les appels n'a été nécessaire dans l'un ou l'autre chargeur.
2. **Demander un état, puis toucher à l'intérieur.** Les entity sets et les teintes ne peuvent être définis que sur un intérieur qui existe et qui est prêt. Vérifier `IsInteriorReady(interior)` avant de les appliquer (page 3).
3. **Retirer d'abord, puis demander le remplaçant** quand deux états s'excluent (voir plus bas), pour que l'ancien placement ne soit jamais visible avec le nouveau.

> **Pas encore vérifié :** aucune de nos sources ne dit si un `RequestIpl` suivi immédiatement d'une native d'intérieur dans la même frame peut échouer. Les deux chargeurs l'évitent en attendant `IsInteriorReady`. Faire de même.

### Sans état : suivre ce qui a été chargé

`IsIplActive` est peu coûteuse, et l'utilitaire courant est :

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

C'est l'utilitaire du chargeur utilisé par la plupart des serveurs (`lib/common.lua`, fonction `EnableIpl`). DisDev IPL garde sa propre table de ce qu'il a demandé et n'appelle `RemoveIpl` que pour les noms qu'il a demandés, plus les listes de « retrait » explicites décrites ci-après. Raison : si deux ressources se partagent le monde, « retirer tout ce qui ressemble à ce qui m'appartient » casse l'autre.

> **Pas encore vérifié :** on ne sait pas si des appels répétés à `RequestIpl` pour un IPL déjà chargé sont sans effet, ce n'est pas documenté. Les éviter.

## Les IPL de retrait : anciens bâtiments, doublons et trous

Certaines mises à jour de la carte remplacent un bâtiment. Le nouvel état est un IPL et l'ancien état correspond à d'autres IPL qu'il faut **retirer**, sinon on obtient des géométries qui se chevauchent (doublons), du scintillement, ou l'ancien intérieur visible à travers le nouveau.

Un exemple vérifié tiré du catalogue DisDev (`data/basegame.json`, entrée `world.fix.fibfountain`) :

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Signification : demander le placement « remove » et enlever les deux IPL du chantier. Un cas plus grand (`data/mp2025_02.json`, entrée `mansions.villa.vinewood`) demande la nouvelle villa et ses LOD, et retire le manoir d'origine, les props d'origine, les balustrades d'origine, les volets et les routes d'origine :

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

Les règles qu'applique DisDev IPL (`client/apply.lua`, `Apply.iplPlan` et `Apply.syncIpls`) :

- un IPL voulu par un état actif n'est jamais retiré par un autre (le « voulu » l'emporte) ;
- un IPL listé dans `remove` n'est retiré que tant que son intérieur est actif, et **redemandé** quand l'intérieur est désactivé ;
- les IPL des autres états exclusifs du même lieu sont retirés s'ils sont chargés (`exclusiveWith`), pour qu'un lieu n'ait jamais deux états à la fois.

### L'échange d'IPL « generic » (trous de LOD)

Certaines villas ont un IPL « generic » qu'il faut retirer quand le joueur est proche, sinon les LOD se cassent. Un chargeur le retire quand le joueur est à moins de 200 m et le redemande au-delà. C'est une règle écrite à la main (`client/specials.lua`, tag `mansionGenericSwap` ; l'autre chargeur a la même règle dans `lib/observers/mansionCullHandler.lua`, avec une interrogation toutes les 1000 ms). Elle n'est vérifiée que sur un tick lent, pas à chaque frame.

## Ce que font les scripts du jeu

Nous avons lu des scripts décompilés du jeu uniquement pour les faits (aucun code n'est copié). Faits vérifiés qui concernent le chargement :

- Les scripts du jeu qui gèrent les intérieurs (par exemple `am_mp_biker_warehouse` pour les laboratoires de motards) activent des **entity sets** sur l'intérieur et ajoutent des timecycles de pièce ; les stades des plants de cannabis sont **cumulatifs** (stade 1, puis 1 et 2, puis 1 à 3) (notes de conception de DisDev IPL, §6.1, d'après la documentation de FiveM).
- Le jeu dessine les noms d'organisation et de club avec des films scaleform sur des render targets (page 4), dans des scripts comme `am_mp_property_int` (en-tête de `client/signage.lua`).

> **Pas encore vérifié :** quels IPL le script du mode libre demande ou retire au début de la session, et dans quel ordre. Nous n'avons pas extrait cette liste des scripts décompilés (les fichiers sont très volumineux ; voir les notes de recherche de DisDev IPL, §1 « Limite de cette session »). Ne pas s'appuyer sur une affirmation à ce sujet tant qu'elle n'a pas été lue.

## Erreurs courantes

- **Deux ressources qui chargent les mêmes IPL** (un chargeur classique plus celui du script). Elles se battent : l'une retire ce que l'autre demande. Utiliser une seule ressource d'IPL (page 5).
- **Retirer un IPL qu'on n'a pas demandé**, ce qui casse une autre ressource ou les IPL de correction propres à la carte.
- **Oublier la liste de retrait d'un remplacement**, puis voir un bâtiment en double ou la façade d'origine à travers le nouveau.
- **Demander un IPL sur une version qui ne l'a pas**, puis déboguer un intérieur « vide » (page 5).
- **Ne pas rendre un état exclusif** : changer le style d'un bureau en ne demandant que le nouvel IPL laisse l'ancien chargé. Retirer d'abord l'IPL de l'ancien style.
- **Tout charger pour tous les joueurs**, y compris les scènes lointaines (North Yankton, l'île de Cayo Perico). DisDev IPL les garde désactivées par défaut (`config.lua` : `northyankton = false`, `cayoperico = false`).

## Sources

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Notes de conception de DisDev IPL
- Source de DisDev IPL : `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, le format de catalogue de DisDev IPL
- `bob74_ipl` (MIT, lecture seule) : `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- la documentation de FiveM
