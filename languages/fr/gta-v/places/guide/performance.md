---
title: "Performance et bonnes pratiques"
parent: "Guide du développeur"
grand_parent: "Lieux"
nav_order: 6
permalink: "/fr/gta-v/places/guide/performance.html"
description: "Un script d'intérieurs ne doit rien coûter quand personne n'est près d'un intérieur, peu quand quelqu'un l'est, et laisser le monde comme il l'a trouvé…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Performance et bonnes pratiques

Un script d'intérieurs ne doit rien coûter quand personne n'est près d'un intérieur, peu quand quelqu'un l'est, et laisser le monde comme il l'a trouvé quand il s'arrête. Cette page liste les règles, chacune avec le motif de code qui la respecte.

> Les chiffres ci-dessous viennent des objectifs de conception propres à DisDev IPL et d'un benchmark hors ligne du tick de son observateur, pas d'une mesure publiée en jeu. Les valeurs de `resmon` en jeu restent à relever (**pas encore vérifié**, listé dans les notes de conception de DisDev IPL). Utiliser `resmon` sur son propre serveur pour confirmer.

## Les règles

### 1. Coût nul au repos

L'état par défaut d'un script d'intérieurs est le sommeil. Une boucle qui se réveille à chaque frame pour demander « suis-je près de quelque chose ? » est la cause habituelle d'une ressource coûteuse.

- **Pas de `Wait(0)` sauf si quelque chose est dessiné cette frame.** Dessiner une enseigne, éliminer une façade et les natives similaires à chaque frame sont légitimes ; les vérifications de position ne le sont pas.
- **Dormir longtemps quand on est loin.** DisDev IPL dort 1500 ms quand aucun intérieur n'est dans les 9 cellules de grille (256 m chacune) autour du joueur, et ne lit que ces cellules (`client/watcher.lua`). Un benchmark hors ligne de ce tick a mesuré environ 0,006 ms par tick, soit environ 0,00 ms dans `resmon` (`AUDIT-PERF.md`).
- **Dormir moins longtemps seulement pendant qu'un chargement a lieu** : 250 ms près d'un intérieur que le jeu n'a pas fini de charger, pendant 20 s au plus, puis retour au repos.
- **Aucune boucle quand rien n'est configuré.** Un thread d'enseigne ne démarre que si un texte d'enseigne est défini ; le thread d'élimination n'existe que pour les entrées qui en ont besoin.

### 2. Du travail à chaque frame seulement à l'intérieur

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Sans cette vérification, une boucle limitée seulement par la distance continue de dessiner quand le joueur est dans la rue à l'intérieur du rayon (page 4, recette 3 ; `client/apply.lua`, `Apply.whileInside`).

### 3. Appliquer la différence, rafraîchir une seule fois

- Comparer l'état cible avec `IsInteriorEntitySetActive` et ne changer que ce qui diffère (page 3).
- Un seul `RefreshInterior(interior)` par lot, et aucun quand rien n'a changé.
- Regrouper les écritures serveur : une écriture de state bag par tick ou par 250 ms au plus, quel que soit le nombre de changements (page 4, recette 2).
- Un appel qui ne change rien doit retourner immédiatement et ne rien publier (l'API de DisDev IPL ignore un appel qui ne change rien ; README).

### 4. Ne pas charger ce que le joueur ne peut pas voir

- Garder les scènes lointaines désactivées par défaut (North Yankton, l'île de Cayo Perico : `northyankton = false`, `cayoperico = false` dans `config.lua`).
- Ne demander les entity sets, teintes et timecycles **que lorsque le joueur est proche** (les IPL eux-mêmes sont demandés tôt et chargés par le jeu selon la distance ; les entity sets sont appliqués à l'approche). C'est la conception de `client/watcher.lua` et de `client/apply.lua`.
- Ignorer les intérieurs que la version ne peut pas afficher (page 1). Ne jamais demander un pack manquant.

### 5. Décharger et tout rendre

Tout ce qui est enregistré doit être rendu à la sortie ou à l'arrêt de la ressource.

| Ce qui a été pris | Comment le rendre |
|---|---|
| Une render target | `ReleaseNamedRendertarget(name)`, seulement si elle a été enregistrée par le script, et quand son dernier utilisateur s'arrête (page 4) |
| Un film scaleform | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Un modèle demandé | `SetModelAsNoLongerNeeded(hash)` |
| Un objet créé | `DeleteObject` / suppression dans `onResourceStop` |
| Un IPL retiré (un « ancien état ») | `RequestIpl(name)` de nouveau quand l'état est désactivé (`client/apply.lua` : `removedIpls`) |
| Un IPL demandé | `RemoveIpl(name)` quand il n'est plus voulu, et seulement pour les noms demandés par le script |
| Un thread | Un drapeau `stop` que le thread lit ; le mettre à la sortie |
| Un drapeau du monde défini pour un lieu | Le drapeau inverse (la minicarte de l'île et du prologue de DisDev IPL n'est activée que lorsque le joueur est proche et désactivée ensuite, `client/specials.lua`) |

À l'arrêt de la ressource, annuler ses changements (`onResourceStop`) : DisDev IPL arrête ses enseignes et rend ce qu'il a changé (`Watcher.stop`, `Signage.stopAll`).

> **Pas encore vérifié :** nos sources ne documentent pas si le jeu décharge et recharge lui-même un intérieur quand le joueur s'éloigne. DisDev IPL suppose que c'est possible (« le jeu peut le décharger ») et réapplique au retour. Faire de même, et ne pas mettre en cache l'état des entity sets d'une visite à l'autre.

### 6. Persistance

Le **serveur** possède l'état choisi, le **client** ne fait que l'afficher.

- Stocker le choix côté serveur : DisDev IPL utilise le magasin clé-valeur de la ressource, une clé par intérieur modifié, de taille bornée (`server/persist.lua` : `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Pas besoin de SQL pour un petit état ; utiliser la base de données si l'état appartient à un joueur ou à une propriété.
- Valider ce qui est relu : les identifiants inconnus et les valeurs invalides sont ignorés, les mauvaises clés supprimées (`Persist.readAll`).
- Ne **pas** sauvegarder à chaque changement d'une rafale. Temporiser, ou ne sauvegarder que les clés qui diffèrent de la valeur par défaut.
- Un client ne décide jamais de l'état sauvegardé.

### 7. Être un bon voisin

- **Un seul chargeur d'IPL par serveur** (page 5).
- **Ne pas toucher aux IPL qu'on n'a pas demandés.** Suivre son propre ensemble.
- **Aucun fichier du jeu dans la ressource.** DisDev IPL ne fournit aucun fichier de Rockstar : les IPL, intérieurs et entity sets sont chargés par leur nom depuis le jeu du joueur.
- **Ne pas intégrer de tests au client livré** ; garder l'outil de débogage désactivé par défaut et sans coût quand il l'est (DisDev IPL : aucun thread ne tourne quand `disdev_ipl_debug` est désactivé).
- **Documenter chaque nom utilisé** (IPL, entity set, archetype) avec la version qu'il demande, pour que le prochain développeur n'ait pas à deviner.

## Mesurer

- `resmon true` dans la console F8 ouvre le moniteur de ressources (usage `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/) ; il demande le client en mode développeur). Regarder la colonne CPU de la ressource dans la rue, à la porte et à l'intérieur.
- Tester une rafale (40 changements de style à la suite) pour voir ce que coûtent les changements, pas seulement le régime établi. C'est le plan que prescrit l'audit de performance de DisDev IPL.

> **Pas encore vérifié :** le plan d'audit utilise aussi la commande `profiler` pour une vue au niveau des fonctions. Cette commande ne figure pas dans notre documentation locale de FiveM, elle n'est donc pas décrite ici ; consulter la documentation officielle avant de l'ajouter.

## Erreurs courantes

- **`Wait(0)` pour détecter la position.** Interroger lentement et limiter le travail à chaque frame.
- **Vérifier chaque intérieur du catalogue à chaque tick** au lieu des cellules autour du joueur.
- **Un rafraîchissement par entity set** au lieu d'un par lot.
- **Recharger tout l'état à chaque déplacement du joueur.** Appliquer la différence.
- **Laisser fuir une render target, un film, un modèle ou un thread** quand le joueur s'éloigne ou que la ressource s'arrête.
- **Retirer des IPL qu'on n'a pas demandés** pour « nettoyer ».
- **Écrire l'état sauvegardé depuis le client** ou sauvegarder à chaque frappe.
- **Persister des valeurs propres à l'exécution** (handles, identifiants de thread). Ne persister que des noms et des choix.

## Sources

- Source de DisDev IPL : `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Notes de conception de DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
