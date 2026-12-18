---
title: "Dépannage"
parent: "Guide du développeur"
grand_parent: "Lieux"
nav_order: 5
permalink: "/fr/gta-v/places/guide/troubleshooting.html"
description: "Quand un intérieur est noir, vide, sans sol, qui scintille ou « mélangé », la cause fait presque toujours partie d'une courte liste. Cette page donne…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Dépannage

Quand un intérieur est noir, vide, sans sol, qui scintille ou « mélangé », la cause fait presque toujours partie d'une courte liste. Cette page donne d'abord le tableau des symptômes, puis les vérifications dans l'ordre qui trouve la cause le plus vite.

> Seules les causes vérifiées dans les données du jeu, la documentation de FiveM ou du code en fonctionnement sont présentées comme des faits. Les causes plausibles mais non confirmées indiquent **probable**. Les lacunes sont signalées **pas encore vérifié**.

## Tableau des symptômes

| Symptôme | Cause vérifiée ou probable | Vérification | Correction |
|---|---|---|---|
| L'intérieur est **noir ou vide**, sans props | Version du jeu trop ancienne pour ce pack | `GetGameBuildNumber()` côté client par rapport au tableau des packs (page 1) | Augmenter `sv_enforceGameBuild` au moins à la version du pack, ou masquer l'intérieur sur les anciennes versions |
| Idem | L'IPL n'a jamais été demandé, ou a été retiré par un autre script | `IsIplActive(name)` dans la console F8 | Le demander ; trouver qui le retire (voir « deux ressources d'IPL ») |
| Idem | L'intérieur est encore en cours de chargement | `IsInteriorReady(interior)` vaut `false` | Attendre et réessayer. DisDev IPL réessaie toutes les 250 ms jusqu'à 20 s tant que le joueur est proche |
| Idem | L'intérieur a été cherché à la mauvaise coordonnée | `GetInteriorAtCoords` renvoie `0` | Utiliser un point au milieu d'une pièce |
| Idem, seulement après une **mise à jour du jeu** | Un identifiant d'intérieur écrit en dur ne correspond plus | Chercher des identifiants numériques dans le code | Chercher l'identifiant à l'exécution (cause probable des mêmes signalements dans un autre chargeur, notes de recherche de DisDev IPL, §2.6 point 1 ; probable, pas démontré) |
| Props ou meubles **manquants**, murs nus | Entity sets non appliqués, ou appliqués avant que l'intérieur soit prêt | `IsInteriorEntitySetActive(interior, set)` | Appliquer après `IsInteriorReady`, puis `RefreshInterior` une fois |
| **Deux styles l'un sur l'autre** | Un groupe exclusif laissé à moitié actif | Lister les entity sets actifs du groupe | Désactiver les autres (page 3) |
| **Mauvaise couleur** ou pas de teinte | Entity set inactif au moment de la coloration, mauvais type passé, ou index hors plage | Le nom de l'entity set est une chaîne ; l'index est dans la plage de l'intérieur | Activer, puis `SetInteriorEntitySetColor`, puis rafraîchir |
| **Trou dans la carte**, sol manquant, bâtiments à moitié présents | Les IPL de correction de la carte de base ne sont pas chargés, ou un IPL de « retrait » a été appliqué sans son remplaçant | Comparer avec la liste de corrections de base d'un chargeur connu (`gtav/base.lua`, dont le commentaire du manifeste dit « Base IPLs to fix holes ») | Charger les IPL de correction et de LOD du pack ; garder le retrait et le remplaçant ensemble (page 2) |
| **Bâtiment en double**, props dupliqués, ancienne façade visible à travers la nouvelle | Les IPL de l'état d'origine sont encore chargés | `IsIplActive` pour chaque IPL de l'ancien état | Retirer les IPL de l'ancien état (page 2, « Les IPL de retrait ») |
| LOD cassés près d'une villa | L'IPL « generic » de la villa est encore chargé quand on est proche | Distance à la villa | Le retirer à moins de 200 m environ, le redemander au-delà (page 2) |
| **La façade scintille** ou cache l'intérieur (agences de The Contract) | Un modèle de façade couvre l'intérieur et doit être éliminé | On est à l'intérieur et la façade est toujours dessinée | `EnableExteriorCullModelThisFrame(model)` et `DisableOcclusionThisFrame()` à chaque frame, seulement à l'intérieur (voir plus bas) |
| Scintillement après le changement d'un style | **Probable :** `RefreshInterior` appelé de nombreuses fois, ou un ancien état toujours chargé | Compter les appels à `RefreshInterior` | Un seul rafraîchissement par lot ; retirer d'abord l'ancien IPL |
| **Textures manquantes**, props blancs ou sans texture | **Pas encore vérifié :** pas assez de preuves vérifiées pour désigner une cause. Les signalements dans le suivi d'un chargeur concernent les LOD et les textures après de nouvelles versions (tickets 123, 185, 187, 189, 192 de ce projet, notes de recherche de DisDev IPL, §2.7) | L'IPL `*_lod` / `*_legacy_fixes` du pack est-il présent ? **Probable** | Charger les IPL de LOD et de correction du pack ; tester sur la version exacte |
| L'enseigne ou l'écran de nom est **vide** | Render target non enregistrée/liée, film non chargé, ou dessin effectué hors de l'intérieur | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Suivre la recette 5 de la page 4 |
| Archetype **DIFFERENT** dans le panneau de débogage de DisDev IPL | Un MLO personnalisé est chargé au même endroit (voir plus bas) | Ligne du panneau `archetype <name> - DIFFERENT (custom MLO?)` | Laisser l'un des deux posséder le lieu ; DisDev IPL laisse l'intérieur intact |
| **Deux ressources d'IPL** actives | Les deux chargent et stylent les mêmes intérieurs et s'annulent mutuellement | Console du serveur, liste des ressources | Arrêter toutes sauf une (voir plus bas) |
| Fonctionne sur Legacy, rien sur **Enhanced** | Le contenu n'est pas dans la version Enhanced, ou un fichier se trouve dans `stream` | Détecter la plateforme (page 1) | Livrer les fichiers réservés à Enhanced dans `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype « DIFFERENT » : un MLO personnalisé se trouve sur un intérieur du jeu

Un pack de carte peut charger son propre intérieur exactement là où se trouve un intérieur du jeu. `GetInteriorAtCoords` renvoie alors **leur** handle, et appliquer les entity sets du jeu dessus ne sert à rien (ou le casse).

DisDev IPL compare l'archetype de l'intérieur trouvé avec celui qu'il attend :

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Quand la vérification échoue, la ressource **laisse cet intérieur intact** et rend ce qu'elle y avait chargé (`client/apply.lua` : `isOurs`, `markConflict`). Si l'archetype d'une entrée est inconnu, la vérification est ignorée pour qu'il n'y ait jamais de fausse alerte.

Comment le voir : le panneau de débogage de DisDev IPL (désactivé par défaut ; `setr disdev_ipl_debug true` dans `server.cfg`, puis la commande `/ipldebug`, qui demande l'ACE `command.ipldebug`) affiche l'identifiant, l'archetype, le hachage, les entity sets actifs et la version, et ajoute `DIFFERENT (custom MLO?)` quand l'archetype n'est pas celui attendu.

Pour faire de même dans son propre script, noter une fois le hachage d'archetype de l'intérieur du jeu (afficher `GetInteriorLocationAndNamehash` dedans sur un serveur non modifié) et comparer à l'exécution. Il est aussi possible d'ignorer un intérieur par son identifiant avec `Config.Disabled` dans DisDev IPL.

Cas typiques où cela arrive : un MLO de commissariat, de concessionnaire ou d'hôpital qui remplace celui du jeu de base. Le suivi d'un chargeur contient de nombreux signalements de ce genre (notes de recherche de DisDev IPL, §2.7, « Conflits avec des MLO »).

## Deux ressources d'IPL en même temps

Deux ressources qui demandent et retirent toutes deux des IPL et activent des entity sets pour les mêmes intérieurs s'annulent mutuellement, dans un ordre qui dépend du moment de démarrage : les résultats changent d'un redémarrage à l'autre.

- DisDev IPL vérifie, au démarrage et au démarrage de toute ressource, ces noms de ressources exacts : `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, et affiche un avertissement `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). Il ne les arrête **pas**, et un dossier renommé n'est pas détecté. Seul le nom `bob74_ipl` a été vérifié comme ressource ; les autres noms sont relevés dans des listes de la communauté et doivent encore être revérifiés (notes de recherche de DisDev IPL, §2.8).
- **À faire :** n'utiliser qu'un seul chargeur d'IPL. Retirer l'autre de `server.cfg` (`ensure`) et redémarrer.
- Une ressource qui **dépend** de l'autre chargeur (l'une de la liste est décrite comme une extension de `bob74_ipl`) ne peut pas simplement être arrêtée ; lire d'abord ses propres notes.
- Ce n'est pas un chargeur d'IPL, mais c'est lié : tout script qui appelle `RemoveIpl` pour des noms que l'on demande aussi.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) indique si une autre ressource tourne (`started`, `starting`).

## Version trop ancienne

Sur un client avec une version plus ancienne, un intérieur d'un pack plus récent peut ne pas exister du tout. DisDev IPL compare le `minBuild` de l'intérieur avec la version (client : `GetGameBuildNumber()`, serveur : `sv_enforceGameBuild`) et :

- ne fait rien pour cet intérieur (pas d'état à moitié chargé, pas d'erreur Lua) ;
- le signale une fois dans la console du serveur : `"<id>" needs game build <n> (sv_enforceGameBuild)` ;
- le liste comme indisponible avec la raison `needs_build` (`ListInteriors` et `GetInterior` la renvoient).

Correction : définir `sv_enforceGameBuild <build>` dans `server.cfg` (au démarrage uniquement, « can not be changed at runtime », [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) et redémarrer.

## Élimination des façades (agences de The Contract et similaires)

Quand un modèle de façade couvre un intérieur, l'indiquer au moteur de rendu, à chaque frame, tant que le joueur est à l'intérieur :

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Exécuter cela dans un thread qui n'existe **que tant que le joueur est à l'intérieur** (page 4, recette 3). DisDev IPL utilise pour cela un tag `exteriorCull:<model>` par entrée de catalogue. Un autre chargeur exécute la même boucle avec `Wait(0)` tant que le joueur est dans le lieu, ce qui est à éviter.

> **Pas encore vérifié :** les noms des modèles de façade par agence se trouvent dans `data/mpsecurity.json` de DisDev IPL ; nous ne les avons pas listés ici car ils ne sont valables que pour ce DLC.

## Ordre de diagnostic rapide

1. La version est-elle assez élevée ? (`GetGameBuildNumber()` côté client)
2. L'IPL est-il actif ? (`IsIplActive`)
3. Obtient-on un intérieur ? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Est-ce le bon intérieur ? (`GetInteriorLocationAndNamehash`, comparer le hachage)
5. Les entity sets sont-ils activés ? (`IsInteriorEntitySetActive`)
6. Une autre ressource le modifie-t-elle ? (liste des ressources ; un seul chargeur)

## Erreurs courantes

- **Déboguer les entity sets avant de vérifier que l'intérieur est le bon.**
- **Supposer que le problème est le même sur tous les clients.** Les clients Legacy et Enhanced, et les clients de versions différentes, peuvent différer.
- **« Corriger » un conflit en tout chargeant deux fois.** Arrêter plutôt l'une des deux ressources.
- **Masquer l'erreur au lieu de vérifier la version.** Un pack manquant est un fait de configuration, pas un bug du script.
- **Laisser l'outil de débogage activé** en production ; celui de DisDev IPL est désactivé par défaut et ne coûte rien quand il l'est.

## Sources

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Source de DisDev IPL : `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Notes de conception de DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, lecture seule) : `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
