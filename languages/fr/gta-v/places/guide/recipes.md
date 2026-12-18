---
title: "Recettes"
parent: "Guide du développeur"
grand_parent: "Lieux"
nav_order: 4
permalink: "/fr/gta-v/places/guide/recipes.html"
description: "Cinq courtes recettes de motifs éprouvés : charger une propriété avec un style, changer le style pour tout le monde depuis le serveur, détecter « le joueur…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Recettes

Cinq courtes recettes de motifs éprouvés : charger une propriété avec un style, changer le style pour tout le monde depuis le serveur, détecter « le joueur est à l'intérieur » sans boucle à chaque frame, se téléporter à l'intérieur en sécurité, et dessiner le nom d'une organisation ou d'un club sur son enseigne. Les extraits sont des versions abrégées de ce que fait DisDev IPL ; ils supposent l'utilitaire `setActive` de la page 3.

## 1. Charger une propriété avec un style (client)

Exemple : le bureau de PDG Arcadius. Chaque style est un IPL (noms issus de `data/mpexecutive.json` de DisDev IPL).

```lua
local OFFICE = {
    coords = vec3(-141.1987, -620.913, 168.8205),   -- a point inside the office
    styles = {
        warm = 'ex_dt1_02_office_01a', classical = 'ex_dt1_02_office_01b', vintage = 'ex_dt1_02_office_01c',
        contrast = 'ex_dt1_02_office_02a', rich = 'ex_dt1_02_office_02b', cool = 'ex_dt1_02_office_02c',
        ice = 'ex_dt1_02_office_03a', conservative = 'ex_dt1_02_office_03b', polished = 'ex_dt1_02_office_03c',
    },
}

local function loadOffice(style)
    for name, ipl in pairs(OFFICE.styles) do
        if name ~= style and IsIplActive(ipl) then RemoveIpl(ipl) end   -- one style at a time
    end
    local wanted = OFFICE.styles[style]
    if wanted and not IsIplActive(wanted) then RequestIpl(wanted) end
end

-- later, when the player is near (see recipe 3), with the interior ready:
local function decorate(interior, withCash)
    setActive(interior, 'office_chairs', true)
    setActive(interior, 'cash_set_01', withCash)
    RefreshInterior(interior)
end
```

Vérification de version d'abord : ce bureau demande la version 1604 ou supérieure (`minBuild` dans le catalogue).

## 2. Changer le style à l'exécution, pour tout le monde

Le **serveur** doit décider (une commande d'administrateur, un achat, un évènement de métier) et **chaque** client, retardataires compris, doit l'afficher.

### State bag ou évènement ?

| | State bag (`GlobalState`) | Évènement réseau |
|---|---|---|
| Joueurs qui arrivent plus tard | Lisent la valeur actuelle (DisDev IPL la lit une fois au démarrage du client) | La ratent, sauf à la renvoyer à la connexion |
| Plusieurs changements en un tick | On choisit quand écrire (DisDev IPL regroupe les écritures, voir plus bas) | Un évènement chacun |
| `sv_stateBagStrictMode true` | Seul le serveur écrit : c'est ce qu'il faut | Non concerné |

Pour un **état de monde partagé et persistant**, un state bag convient mieux. Utiliser un évènement pour les effets ponctuels. Sources : [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (l'état global est « server-set, client-read » ; avec `sv_stateBagStrictMode`, seul le serveur peut modifier un state bag).

### Serveur

```lua
-- server: the only writer. Validate everything, a client never sends this value.
local STYLES = { warm = true, classical = true, vintage = true, contrast = true, rich = true,
                 cool = true, ice = true, conservative = true, polished = true }

local function setOfficeStyle(style, cash)
    if not STYLES[style] then return false, 'invalid_style' end
    GlobalState['myres:office'] = { style = style, cash = cash == true }   -- replicated to all clients
    return true
end
```

### Client

```lua
-- apply the value when it changes AND once at start (read the current value; do not wait for a change)
local function apply(value)
    if type(value) ~= 'table' then return end
    -- validate: the server is trusted, but a client script must never break on a bad value
    loadOffice(value.style)
    state.wantedCash = value.cash
    state.dirty = true            -- the watcher (recipe 3) re-applies when the player is near
end

AddStateBagChangeHandler('myres:office', 'global', function(_, _, value) apply(value) end)
CreateThread(function() apply(GlobalState['myres:office']) end)
```

Points à reprendre de DisDev IPL :

- **Le gestionnaire reçoit la nouvelle `value` en argument.** « The old value is still stored in the state bag at the time this callback executes » ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)) : ne pas lire `GlobalState[...]` dans le gestionnaire.
- **Lire la valeur actuelle une fois au démarrage** (`GlobalState['...']`), puis suivre les changements (`client/main.lua`).
- **Regrouper les changements.** DisDev IPL écrit le bag au plus une fois toutes les 250 ms et le client demande une synchronisation par tick, quel que soit le nombre de changements (`server/state.lua` : `PUBLISH_MS = 250` ; `client/main.lua` : `requestSync`).
- **Valider des deux côtés.** Le client vérifie chaque identifiant et chaque choix par rapport à son propre catalogue, pour qu'un bag falsifié ou incohérent ne puisse pas le casser (`client/apply.lua`, `validLayers`).
- **Persister côté serveur** si le choix doit survivre à un redémarrage : DisDev IPL utilise le magasin clé-valeur de la ressource, une clé par intérieur modifié (`server/persist.lua` ; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Vue par joueur** (un visiteur voit le décor du propriétaire) : écrire `Player(src).state:set('myres:view', value, true)` depuis le serveur et écouter avec le filtre de bag `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Ne pas faire confiance à une demande du client pour changer le style.** Si un joueur peut la déclencher (un menu), valider, limiter le débit et vérifier la propriété côté serveur avant d'écrire le bag.

## 3. Détecter « le joueur est à l'intérieur » à moindre coût

Il n'y a pas besoin d'une boucle `Wait(0)`, et on a rarement besoin d'une boucle rapide.

**Option A : interroger sur un tick lent**, en comparant le handle qui intéresse :

```lua
-- 500 ms is enough to know "inside / outside"; what you do at 60 fps is a separate decision
CreateThread(function()
    local last = 0
    while true do
        local current = GetInteriorFromEntity(PlayerPedId())   -- 0 outside
        if current ~= last then
            last = current
            TriggerEvent('myres:interiorChanged', current)
        end
        Wait(500)
    end
end)
```

C'est le motif du chargeur que la plupart des serveurs utilisent (`lib/observers/interiorIdObserver.lua`, 500 ms) et de `Apply.whileInside` de DisDev IPL (vérification toutes les 500 ms, dessin à chaque frame seulement à l'intérieur).

**Option B : filtrer d'abord par distance** (idéal avec beaucoup d'intérieurs). DisDev IPL place chaque intérieur dans une grille de 256 m, dort 1500 ms quand aucun intérieur n'est dans les 9 cellules autour du joueur, et ne se réveille à 250 ms que tant qu'un intérieur proche du joueur est encore en cours de chargement (`client/watcher.lua`). Au repos, le coût est une lecture de position et neuf recherches de cellules toutes les 1,5 s.

**Si un travail à chaque frame est nécessaire à l'intérieur** (dessin, élimination), l'exécuter seulement à l'intérieur et laisser le thread dormir dehors :

```lua
local function whileInside(interior, state, frame)
    local inside, nextCheck = false, 0
    while not state.stop do
        local now = GetGameTimer()
        if now >= nextCheck then
            inside = GetInteriorFromEntity(PlayerPedId()) == interior
            nextCheck = now + 500
        end
        if inside then frame(); Wait(0) else Wait(500) end
    end
end
```

Créer ce thread quand le joueur s'approche, et mettre `state.stop = true` quand il s'éloigne.

## 4. Se téléporter dans un intérieur en sécurité

Se téléporter dans un intérieur pas encore chargé fait tomber le joueur à travers le sol ou dans le vide. Ce que fait la téléportation de débogage de DisDev IPL (`client/debug.lua`, `Debug.teleport`) :

```lua
local function teleportIn(p)               -- p = vector4 (x, y, z, heading)
    local ped = PlayerPedId()
    DoScreenFadeOut(250)
    local t = GetGameTimer() + 1000
    while not IsScreenFadedOut() and GetGameTimer() < t do Wait(0) end   -- bounded wait

    RequestCollisionAtCoord(p.x, p.y, p.z)
    SetEntityCoordsNoOffset(ped, p.x, p.y, p.z, false, false, false)
    SetEntityHeading(ped, p.w)

    t = GetGameTimer() + 5000
    while not HasCollisionLoadedAroundEntity(ped) and GetGameTimer() < t do
        RequestCollisionAtCoord(p.x, p.y, p.z)    -- ask again while waiting
        Wait(50)
    end
    DoScreenFadeIn(250)
end
```

Natives : `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Les règles qui rendent le tout robuste :

- **Demander l'IPL avant la téléportation**, pour que l'intérieur ait une chance de se charger (recette 1).
- **Chaque attente a un délai maximal** (1 s pour le fondu, 5 s pour la collision). Une téléportation qui attend indéfiniment bloque le joueur.
- **Continuer à demander la collision** pendant l'attente (l'appel à `RequestCollisionAtCoord` dans la boucle).
- Fondu au noir puis retour : cela masque l'apparition brutale des éléments et la « stabilisation » de l'intérieur.
- Pour un intérieur avec des entity sets, les appliquer **après** l'arrivée, une fois `IsInteriorReady(interior)` vrai (page 3), pas avant.

> **Pas encore vérifié :** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) sont listées dans la recherche de DisDev IPL comme utiles pour garder un intérieur en mémoire avant d'appliquer des entity sets loin du joueur (notes de recherche de DisDev IPL, §5), mais ni la documentation ni notre code ne montrent le comportement exact. Non utilisées dans DisDev IPL aujourd'hui.

## 5. Noms d'organisation et de club sur les enseignes (render targets, scaleform)

Les bureaux de PDG affichent le nom de l'organisation sur un écran mural ; les locaux de motards affichent le nom du club sur un tableau noir. Les noms ne sont **pas** des entity sets : le jeu dessine un film scaleform sur une **render target nommée** liée à un modèle de prop. DisDev IPL procède comme les scripts du jeu (`client/signage.lua`, en-tête : « am_mp_property_int »).

Définitions vérifiées dans le jeu (`shared/catalogue.lua`) :

| Enseigne | Render target | Modèle | Film scaleform | Méthode et paramètres |
|---|---|---|---|---|
| Bureau de PDG | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)` ; grande render target ; rectangle de dessin `{0.196, 0.245, 0.46, 0.66}`, alignement gfx `73, 73` |
| Local de motards | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)` ; grande render target ; rectangle de dessin `{0.0975, 0.105, 0.235, 0.35}` |

L'argument `style` de l'enseigne du bureau est un entier par style de bureau : `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

La séquence, une seule fois, quand le joueur s'approche d'un intérieur qui a un texte d'enseigne :

```lua
RegisterNamedRendertarget('prop_ex_office_text', false)           -- only if not already registered
LinkNamedRendertarget(GetHashKey('ex_prop_ex_office_text'))       -- only if not already linked
local renderId = GetNamedRendertargetRenderId('prop_ex_office_text')

local movie = RequestScaleformMovie('ORGANISATION_NAME')
while not HasScaleformMovieLoaded(movie) do Wait(50) end          -- add a timeout in real code

BeginScaleformMovieMethod(movie, 'SET_ORGANISATION_NAME')
ScaleformMovieMethodAddParamLiteralString('My Company')           -- the text
ScaleformMovieMethodAddParamInt(8)                                -- style: polished
ScaleformMovieMethodAddParamInt(0)
ScaleformMovieMethodAddParamInt(0)
EndScaleformMovieMethod()
SetScaleformMovieToUseLargeRt(movie, true)
```

Et **à chaque frame, seulement quand le joueur est à l'intérieur** (utiliser `whileInside` de la recette 3) :

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

En partant : `SetScaleformMovieAsNoLongerNeeded(movie)` et `ReleaseNamedRendertarget('prop_ex_office_text')` si elle a été enregistrée par le script.

Ce que DisDev IPL a appris à ses dépens :

- **Un nom de render target n'existe qu'une fois dans tout le jeu.** Deux bureaux partagent `prop_ex_office_text`. La réserver avec un **compteur d'utilisation**, ne la libérer que quand le dernier utilisateur s'arrête, et le faire **immédiatement** à l'arrêt, jamais depuis un thread qui se réveille plus tard : sinon l'enseigne suivante (téléportation d'un bureau à un autre) dessine sur une cible qui vient d'être libérée (`client/signage.lua`, `Signage.claim` / `unclaim` ; également consigné dans les leçons du studio, 13/12/2026).
- **Vérifier avant d'enregistrer** : `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked` ; ne libérer que ce qui a été enregistré (`owned`).
- **Charger le film une fois, dessiner à chaque frame seulement à l'intérieur.** DisDev IPL charge quand le joueur est dans le rayon de l'intérieur et ne dessine que lorsque `GetInteriorFromEntity` indique qu'il est dedans (vérifié toutes les 500 ms). Rien ne tourne quand aucun texte d'enseigne n'est défini.
- **Mettre un délai maximal au chargement du scaleform** (5 s) et consigner une seule fois s'il échoue.
- **Le texte d'enseigne est du texte brut.** DisDev IPL refuse `~`, `<` et `>` (codes de mise en forme du jeu) pour qu'un nom choisi par un joueur ne puisse pas injecter de mise en forme (README).
- **La version d'un autre chargeur** de l'enseigne de bureau boucle avec `Wait(0)` tant que le joueur est dans le lieu (notes de recherche de DisDev IPL, §2.6 point 6). À éviter.

Natives utilisées, toutes dans natives : `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId` ; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Pas encore vérifié :** la signification des deux derniers paramètres entiers de `SET_ORGANISATION_NAME` et du dernier paramètre de `DrawScaleformMovie` n'est pas documentée dans nos sources (DisDev IPL passe `0, 0` et `0`, comme le jeu). Les noms de boîtes de nuit sont des entity sets, pas une enseigne (notes de recherche de DisDev IPL, §8).

## Erreurs courantes

- **Écrire le state bag depuis le client**, ou depuis un évènement réseau sans vérifier qui l'a demandé.
- **Lire `GlobalState[key]` dans le gestionnaire de changement** (il contient encore l'ancienne valeur).
- **Oublier la lecture initiale** : un client qui démarre après que la valeur a été définie affiche le style par défaut.
- **Un thread `Wait(0)` permanent « pour savoir si le joueur est à l'intérieur ».** Interroger toutes les 500 ms et ne faire le travail à chaque frame qu'à l'intérieur.
- **Se téléporter d'abord et demander la collision après**, ou attendre la collision sans délai maximal.
- **Enregistrer deux fois une render target** ou en libérer une qu'une autre enseigne utilise encore.
- **Ne pas rendre `SetTextRenderId` à la cible par défaut** : tous les autres appels de dessin vont alors vers l'enseigne.
- **Charger un film scaleform à chaque frame** au lieu d'une seule fois.

## Sources

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (fichiers nommés ci-dessus)
- Source de DisDev IPL : `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, lecture seule) : `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
