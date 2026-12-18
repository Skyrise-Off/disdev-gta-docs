---
title: "Entity sets, teintes et styles"
parent: "Guide du développeur"
grand_parent: "Lieux"
nav_order: 3
permalink: "/fr/gta-v/places/guide/entity-sets-and-styles.html"
description: "Une fois qu'un intérieur existe, son aspect est surtout une liste d'entity sets que l'on active et désactive, plus une teinte pour certains. Cette page…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sets, teintes et styles

Une fois qu'un intérieur existe, son aspect est surtout une liste d'**entity sets** que l'on active et désactive, plus une **teinte** pour certains. Cette page couvre la recherche du handle de l'intérieur, l'activation des entity sets, leur coloration, les cas où `RefreshInterior` est nécessaire, et le motif des entity sets numérotés (`cash_set_01` à `cash_set_24`).

## Trouver le handle de l'intérieur

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Signature | Remarques | Fichier |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | « Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0. » Utiliser un point **à l'intérieur** de l'intérieur. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Pareil, mais le nom du type d'intérieur est passé en paramètre. La documentation note que `GetInteriorAtCoords` renvoie le même résultat sans le type. À utiliser seulement pour cibler un archetype précis à un endroit partagé. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0` quand l'entité est dehors. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Protection contre les handles périmés. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | L'intérieur est assez chargé pour être modifié. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Position et hachage du nom d'archetype ; sert à vérifier quel intérieur a été obtenu (page 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Remarques issues du code en fonctionnement :

- En Lua, la dernière native renvoie deux valeurs : `local _, hash = GetInteriorLocationAndNamehash(interior)` (`client/apply.lua` de DisDev IPL).
- `GetInteriorAtCoords` peut renvoyer `0` tant que l'intérieur est encore en cours de chargement. L'observateur de DisDev IPL réessaie simplement toutes les 250 ms tant que le joueur est proche, pendant 20 s au plus, puis revient à son tick de repos (`client/watcher.lua` : `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Choisir une coordonnée **au milieu d'une pièce**, pas sur un mur ni à la porte. Le catalogue de DisDev utilise « un point à l'intérieur de l'intérieur » pour chaque entrée (notes de recherche de DisDev IPL, §7).

> **Pas encore vérifié :** les pages de natives ci-dessus ne disent rien de la sémantique de la chaîne `interiorType`. Le commentaire de la documentation liste des exemples (`"V_Michael"`, `"V_Franklins"`...) mais le code de DisDev IPL évite cette native et utilise `GetInteriorAtCoords` plus une vérification de l'archetype.

## Activer et désactiver les entity sets

| Native | Signature | Fichier |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Toutes côté client. Les noms d'entity sets sont de simples chaînes qui appartiennent à un intérieur (`walls_01`, `furnishings_02`, `cash_set_03`). Les noms ne sont pas partagés entre intérieurs ; le même nom peut exister dans plusieurs.

```lua
local function setActive(interior, set, on)
    local active = IsInteriorEntitySetActive(interior, set)
    if on and not active then
        ActivateInteriorEntitySet(interior, set)
    elseif not on and active then
        DeactivateInteriorEntitySet(interior, set)
    end
end

setActive(interior, 'walls_02', true)
setActive(interior, 'walls_01', false)
RefreshInterior(interior)         -- once, after the batch
```

Pourquoi vérifier d'abord `IsInteriorEntitySetActive` : cela rend le code **idempotent**. Appliquer deux fois le même état ne coûte alors aucun changement et, surtout, permet de décider si un rafraîchissement est nécessaire.

### Les styles sont généralement des « groupes exclusifs »

Un « style » d'intérieur (murs en briques ou unis, trois packs de mobilier) est en pratique un groupe d'entity sets dont **un seul** doit être actif. Toujours désactiver les autres :

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Oublier la moitié « désactivation » est la raison la plus fréquente de deux styles de murs dessinés l'un sur l'autre.

## Teintes

Certains entity sets acceptent un index de couleur.

| Native | Signature | Fichier |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Le fichier de la documentation porte l'ancien nom de la native (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). La même native apparaît dans la base de données des natives sous le nom `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (la base de données des natives) ; la recherche de DisDev IPL note qu'elle a été introduite dans la version 877 de FiveM sous ce nom, et que la documentation des natives de citizenfx liste encore le nom `_COLOR` (notes de recherche de DisDev IPL, §5). **En Lua, les deux chargeurs que nous avons lus appellent `SetInteriorEntitySetColor`** et cela fonctionne. Si le linter ou l'éditeur ne connaît que `SetInteriorEntitySetTintIndex`, la signature est la même.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

À retenir :

- L'index de couleur est un **index de palette propre à l'intérieur**, pas une valeur RVB. La plage valide dépend de l'intérieur : DisDev IPL stocke un `max` par entrée (3 pour la villa de Vinewood dans `data/mp2025_02.json`, 9 pour les murs du local de motards).
- **Activer l'entity set, puis le colorer.** Les deux chargeurs que nous avons lus le font dans cet ordre. On ne sait pas si colorer un entity set inactif est conservé : ce n'est pas documenté (**pas encore vérifié** ; la recherche de DisDev IPL signale elle-même « à vérifier en jeu » pour les styles de la villa).
- **Aucune native ne relit la teinte.** Garder la valeur définie dans une table propre (notes de recherche de DisDev IPL, §5).
- Passer un mauvais type est silencieux : un chargeur passait un booléen à la place du nom de l'entity set, et la teinte n'a jamais été appliquée (notes de recherche de DisDev IPL, §2.6 point 2).

## Quand `RefreshInterior` est-il nécessaire ?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) n'a pas de description. Ce que fait le code que nous avons lu, de façon constante :

- Après **un lot** d'activations, de désactivations et de changements de couleur, l'appeler **une fois** pour l'intérieur.
- Après `SetInteriorRoomTimecycle`, l'appeler aussi ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) le montre dans son exemple).
- Ne pas l'appeler quand rien n'a changé. DisDev IPL compare l'état cible avec ce qui est actif et n'appelle `RefreshInterior` que si quelque chose a changé (`client/apply.lua`, `Apply.interior`).
- Ne pas l'appeler à chaque frame ni dans une boucle de changements individuels.

> **Pas encore vérifié :** le mécanisme exact (ce que le rafraîchissement reconstruit) et son coût. Une note de recherche de DisDev signale le coût visuel de `RefreshInterior` comme non mesuré : retirer puis restaurer un grand entity set pourrait faire scintiller l'intérieur (la documentation de FiveM, « à vérifier en jeu »). Pour animer un décor, préférer faire apparaître de petits objets mobiles plutôt que de basculer un grand entity set.

## Entity sets numérotés : le motif `cash_set_01` à `cash_set_24`

Plusieurs intérieurs exposent une famille d'entity sets qui ne diffèrent que par un numéro. Les bureaux de PDG ont `cash_set_01` à `cash_set_24` ; les props « swag » existent en trois niveaux de remplissage (`swag_art`, `swag_art2`, `swag_art3`). Générer les noms, ne jamais les taper :

```lua
local function cashSet(n) return ('cash_set_%02d'):format(n) end   -- cash_set_01 .. cash_set_24

--- Show "level" cash piles; everything above is hidden.
local function setCashLevel(interior, level)
    for n = 1, 24 do
        setActive(interior, cashSet(n), n <= level)
    end
    RefreshInterior(interior)
end
```

On **ne sait pas** dans nos sources si les entity sets d'argent sont **cumulatifs** (le 03 contient les 01 et 02) ou si chacun est une pile distincte (DisDev IPL modélise chacun comme une option indépendante et indique que la logique par niveau demande les scripts du jeu pour être confirmée : **pas encore vérifié**). Le code ci-dessus traite `n <= level` comme « afficher les piles jusqu'au niveau », ce qui est un choix d'affichage, pas une affirmation sur le jeu.

Là où le comportement cumulatif **est** vérifié :

- Réserves du local de motards : trois niveaux, cumulatifs : niveau 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, variante `stash_meth` ; la documentation de FiveM, §3).
- Stades des plants de la ferme de cannabis : stade 1, puis 1 et 2, puis 1 à 3 (notes de recherche de DisDev IPL, §6.1).
- Laboratoire de cocaïne : le jeu active `table_equipment` **et** `table_equipment_upgrade` ensemble pour le laboratoire amélioré ; un autre chargeur remplace l'un par l'autre (notes de recherche de DisDev IPL, §6.1).

## Timecycles de pièce (facultatif)

Pour teinter la lumière d'une pièce (DisDev IPL le fait pour certains laboratoires) :

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Les trois sont dans les natives. Vérifier les noms des modificateurs de timecycle dans les données du jeu avant de les utiliser (les données du jeu).

## Erreurs courantes

- **Utiliser une coordonnée dans la rue** à côté de l'intérieur : `GetInteriorAtCoords` renvoie `0`.
- **Appliquer des entity sets avant `IsInteriorReady`.** Les deux chargeurs que nous avons lus attendent d'abord un handle valide et prêt ; l'effet d'un appel trop précoce n'est pas documenté (**pas encore vérifié**), il ne faut donc pas compter dessus.
- **Ne pas désactiver les autres membres d'un groupe exclusif**, ce qui produit deux styles à la fois.
- **Taper à la main 24 noms d'entity sets** et en mal orthographier un. Les générer.
- **Un `RefreshInterior` par entity set** : regrouper, puis rafraîchir une seule fois.
- **Tout réappliquer** à chaque déplacement du joueur. Appliquer la **différence** et seulement quand quelque chose a changé.
- **Appliquer des entity sets à un intérieur qui n'est pas le sien** (un MLO personnalisé au même endroit) : vérifier d'abord l'archetype (page 5).
- **S'attendre à ce que l'état persiste.** Les entity sets sont un état d'exécution côté client. DisDev IPL oublie ce qu'il a appliqué quand le joueur s'éloigne, « le jeu peut le décharger », et réapplique au retour (`client/apply.lua`, `Apply.forget`). Faire de même (page 6).

## Sources

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- la base de données des natives
- Source de DisDev IPL : `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Notes de conception de DisDev IPL, `bob74_ipl` (MIT, lecture seule) : `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
