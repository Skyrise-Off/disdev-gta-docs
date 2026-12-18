---
title: "sv_enforceGameBuild"
parent: "Bases de FiveM"
grand_parent: "FiveM"
nav_order: 8
permalink: "/fr/fivem/basics/sv-enforcegamebuild.html"
description: "sv_enforceGameBuild dit à chaque client quelle mise à jour du jeu (title update et contenu des DLC) charger sur votre serveur. Les véhicules, armes,…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# sv_enforceGameBuild

`sv_enforceGameBuild` dit à chaque client quelle mise à jour du jeu (title update et contenu des DLC) charger sur votre serveur. Les véhicules, armes, vêtements, intérieurs et changements de carte d'une mise à jour n'existent en jeu que si le serveur impose ce build ou un plus récent. Chaque build contient tout ce qui a été ajouté avant lui.

## Le régler

1. Ouvrez `server.cfg` et ajoutez la ligne vers le haut, avant les lignes `ensure`. Un numéro ou l'un de ses alias, les deux marchent.
2. Avec txAdmin, vous pouvez plutôt mettre `+set sv_enforceGameBuild 3889` dans **Settings → FXServer → Additional Arguments**.
3. Redémarrez tout le serveur (arrêt puis démarrage de FXServer, ou redémarrage depuis txAdmin). La valeur n'est lue qu'au démarrage : `restart`, `refresh` ou changer la convar pendant que le serveur tourne ne fait rien.
4. Connectez-vous une fois. Le FiveM de chaque joueur relance le jeu sur le nouveau build la première fois (« build transition »). Un joueur peut l'éviter en lançant FiveM avec `-b<build>` dans un raccourci (par exemple `FiveM.exe -b3889`).

```cfg
# server.cfg: near the top, before the resources
sv_enforceGameBuild 3889

# same thing with an alias
# sv_enforceGameBuild mp2026_01
```

## Tous les builds

Le bouton de copie copie toute la ligne de `server.cfg`. Les lignes sans numéro sont des mises à jour que FiveM n'a jamais eues comme build à part : leur contenu arrive avec le build suivant.

| Build | Alias | Mise à jour | Année | Véhicules | Armes | Peds | IPL |
|---|---|---|---|---|---|---|---|
| <code>sv_enforceGameBuild 1</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 1" data-done="Copié" aria-label="Copier sv_enforceGameBuild 1" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | — | Base game without DLC | — | — | — | — | — |
| <code>sv_enforceGameBuild 1604</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 1604" data-done="Copié" aria-label="Copier sv_enforceGameBuild 1604" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `xm18`, `christmas2018`, `mpchristmas2018` | Arena War | 2018 | [46](#build-1604) | [3](#build-1604) | [4](../../gta-v/characters/index.md) | [5](../../gta-v/places/ipls/mpchristmas2018.md) |
| — (dans 2060) | — | The Diamond Casino &amp; Resort | 2019 | [22](#build-2060-mpvinewood) | 0 | [37](../../gta-v/characters/index.md) | [8](../../gta-v/places/ipls/mpvinewood.md) |
| — (dans 2060) | — | The Diamond Casino Heist | 2019 | [20](#build-2060-mpheist3) | [3](#build-2060-mpheist3) | [17](../../gta-v/characters/index.md) | [4](../../gta-v/places/ipls/index.md) |
| <code>sv_enforceGameBuild 2060</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 2060" data-done="Copié" aria-label="Copier sv_enforceGameBuild 2060" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `sum`, `mpsum` | Los Santos Summer Special | 2020 | [15](#build-2060) | 0 | 0 | [2](../../gta-v/places/ipls/index.md) |
| <code>sv_enforceGameBuild 2189</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 2189" data-done="Copié" aria-label="Copier sv_enforceGameBuild 2189" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `h4`, `heist4`, `mpheist4` | Cayo Perico Heist | 2020 | [21](#build-2189) | [3](#build-2189) | [49](../../gta-v/characters/index.md) | [125](../../gta-v/places/ipls/mpheist4.md) |
| <code>sv_enforceGameBuild 2372</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 2372" data-done="Copié" aria-label="Copier sv_enforceGameBuild 2372" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `tuner`, `mptuner` | Los Santos Tuners | 2021 | [18](#build-2372) | 0 | [21](../../gta-v/characters/index.md) | [7](../../gta-v/places/ipls/mptuner.md) |
| <code>sv_enforceGameBuild 2545</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 2545" data-done="Copié" aria-label="Copier sv_enforceGameBuild 2545" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `security`, `mpsecurity` | The Contract | 2021 | [17](#build-2545) | [4](#build-2545) | [49](../../gta-v/characters/index.md) | [19](../../gta-v/places/ipls/mpsecurity.md) |
| <code>sv_enforceGameBuild 2612</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 2612" data-done="Copié" aria-label="Copier sv_enforceGameBuild 2612" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mpg9ec` | — | 2022 | [5](#build-2612) (Enhanced seulement) | 0 | 0 | 0 |
| <code>sv_enforceGameBuild 2699</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 2699" data-done="Copié" aria-label="Copier sv_enforceGameBuild 2699" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mpsum2` | The Criminal Enterprises | 2022 | [18](#build-2699) | [3](#build-2699) | [9](../../gta-v/characters/index.md) | [1](../../gta-v/places/ipls/index.md) |
| <code>sv_enforceGameBuild 2802</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 2802" data-done="Copié" aria-label="Copier sv_enforceGameBuild 2802" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mpchristmas3` | Los Santos Drug Wars | 2022 | [17](#build-2802) | [4](#build-2802) | [27](../../gta-v/characters/index.md) | [10](../../gta-v/places/ipls/mpchristmas3.md) |
| <code>sv_enforceGameBuild 2944</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 2944" data-done="Copié" aria-label="Copier sv_enforceGameBuild 2944" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mp2023_01` | San Andreas Mercenaries | 2023 | [17](#build-2944) | [1](#build-2944) | [11](../../gta-v/characters/index.md) | [1](../../gta-v/places/ipls/index.md) |
| <code>sv_enforceGameBuild 3095</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 3095" data-done="Copié" aria-label="Copier sv_enforceGameBuild 3095" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mp2023_02` | The Chop Shop | 2023 | [33](#build-3095) | [3](#build-3095) | [22](../../gta-v/characters/index.md) | [14](../../gta-v/places/ipls/mp2023_02.md) |
| <code>sv_enforceGameBuild 3258</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 3258" data-done="Copié" aria-label="Copier sv_enforceGameBuild 3258" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mp2024_01` | Bottom Dollar Bounties | 2024 | [21](#build-3258) | [1](#build-3258) | [15](../../gta-v/characters/index.md) | [15](../../gta-v/places/ipls/mp2024_01.md) |
| <code>sv_enforceGameBuild 3407</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 3407" data-done="Copié" aria-label="Copier sv_enforceGameBuild 3407" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mp2024_02` | Agents of Sabotage | 2024 | [18](#build-3407) | 0 | [10](../../gta-v/characters/index.md) | [8](../../gta-v/places/ipls/mp2024_02.md) |
| <code>sv_enforceGameBuild 3570</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 3570" data-done="Copié" aria-label="Copier sv_enforceGameBuild 3570" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mp2025_01` | Money Fronts | 2025 | [19](#build-3570) | 0 | [18](../../gta-v/characters/index.md) | [9](../../gta-v/places/ipls/mp2025_01.md) |
| <code>sv_enforceGameBuild 3751</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 3751" data-done="Copié" aria-label="Copier sv_enforceGameBuild 3751" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mp2025_02` | A Safehouse in the Hills | 2025 | [15](#build-3751) | 0 | [12](../../gta-v/characters/index.md) | [20](../../gta-v/places/ipls/mp2025_02.md) |
| <code>sv_enforceGameBuild 3889</code><button type="button" class="vcopy" data-copy="sv_enforceGameBuild 3889" data-done="Copié" aria-label="Copier sv_enforceGameBuild 3889" title="Copier"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z"/></svg></button> | `mp2026_01` | The Kortz Center Heist | 2026 | pas encore dans nos données |  |  |  |

## FiveM Legacy et FiveM pour GTAV Enhanced

| | FiveM Legacy | FiveM pour GTAV Enhanced |
|---|---|---|
| Builds | tous les builds du tableau | seulement le dernier (The Kortz Center Heist) |
| Sans la convar | réglez-la toujours | le dernier build se charge |
| `sv_enforceGameBuild 1` | jeu de base sans DLC | jeu de base sans DLC |
| Véhicules Expanded & Enhanced (`mpg9ec`) | n'apparaissent jamais | disponibles |
| Assets streamés | dossier `stream` | dossier `stream_enhanced` s'il existe, sinon `stream` |

Sur Enhanced, on ne peut pas choisir un ancien build : écrivez vos ressources pour le dernier, et vérifiez le contenu avec `IsModelInCdimage` avant de l'utiliser si votre ressource vise aussi des serveurs Legacy.

## sv_replaceExeToSwitchBuilds

Cette convar expérimentale décide comment un client fait tourner un ancien build :

- `true` (par défaut jusqu'à la version serveur 12871) : le client télécharge les fichiers de ce build et lance son ancien exécutable du jeu.
- `false` (par défaut à partir de la version serveur 12872) : le client garde le dernier exécutable du jeu et ne charge que les packs DLC du build imposé.
- Avec `sv_enforceGameBuild 1`, le client se comporte toujours comme avec `false`.

Les joueurs ne doivent voir aucune différence. Cfx prévoit de ne garder que `false` ; signalez toute différence comme un bug.

## Vérifier le build dans le code

- **Client :** `GetGameBuildNumber()` renvoie le build sur lequel tourne le jeu. La liste des valeurs possibles contient aussi des builds internes (comme 3323 ou 3788) : comparez avec `>=`, jamais avec `==`.
- **Serveur :** `GetGameBuildNumber()` renvoie `0` sur FXServer. Lisez plutôt la convar : `GetConvarInt('sv_enforceGameBuild', 0)`.
- **Manifeste :** `dependency '/gameBuild:2944'` (numéro ou alias) empêche la ressource de démarrer sur un build plus bas, avec un message clair dans la console.

```lua
-- client: use a vehicle of The Chop Shop only when the build has it
local model = `driftcypher`
if GetGameBuildNumber() >= 3095 and IsModelInCdimage(model) then
  RequestModel(model)
  -- ...
end

-- server: the enforced build
local build = GetConvarInt('sv_enforceGameBuild', 0)
print(('Server enforces game build %d'):format(build))

-- fxmanifest.lua: refuse to start below build 2944
-- dependency '/gameBuild:2944'
```

## Erreurs courantes

| Ce que vous voyez | Pourquoi | Solution |
|---|---|---|
| Un véhicule, ped ou arme d'une mise à jour récente n'apparaît pas ; le modèle est invalide ou `IsModelInCdimage` renvoie false | Le build imposé est plus ancien que la mise à jour | Montez `sv_enforceGameBuild` au build de cette mise à jour (voir le tableau) et redémarrez le serveur |
| L'un des cinq véhicules Expanded & Enhanced (`arbitergt`, `astron2`, `cyclone2`, `ignus2`, `s95`) n'apparaît jamais | Le contenu du pack `mpg9ec` n'existe que dans GTA V Enhanced | Prenez un autre modèle sur FiveM Legacy |
| Une ressource ne démarre pas ; la console cite une dépendance `gameBuild` | Son manifeste demande un build plus haut | Montez le build ou prenez une version plus ancienne de la ressource |
| Un intérieur ou un IPL d'une mise à jour est vide ou absent | Build trop bas, ou une ressource de carte comme bob74_ipl attend un build plus récent | Montez le build ; mettez à jour la ressource de carte |
| Vous avez changé la valeur et rien n'a changé | La convar n'est lue qu'au démarrage | Arrêtez puis démarrez tout le serveur |
| Les joueurs relancent leur jeu en se connectant | Première connexion sur un nouveau build | Normal ; un raccourci avec `-b<build>` l'évite |
| Les vêtements add-on affichent les mauvaises pièces après un changement de build | Les index globaux des drawables se décalent quand des collections officielles s'ajoutent | Enregistrez les vêtements avec le nom de collection et l'index local (natives par collection) |
| `sv_enforceGameBuild 3407` sur un serveur Enhanced ne fait rien | Enhanced ne prend en charge que le dernier build | Retirez la ligne, ou mettez `1` pour le jeu de base |

## Contenu ajouté par chaque build

Nombres et listes tirés des données de ce site. Un build contient aussi tout ce qu'ont ajouté les builds précédents.

<h3 id="build-1604">1604 · Arena War · 2018</h3>

**Véhicules (46):** [Apocalypse Bruiser](../../gta-v/vehicles/catalogue/off-road.md#bruiser) · [Apocalypse Brutus](../../gta-v/vehicles/catalogue/off-road.md#brutus) · [Apocalypse Cerberus](../../gta-v/vehicles/catalogue/commercial.md#cerberus) · [Apocalypse Deathbike](../../gta-v/vehicles/catalogue/motorcycles.md#deathbike) · [Apocalypse Dominator](../../gta-v/vehicles/catalogue/muscle.md#dominator4) · [Apocalypse Impaler](../../gta-v/vehicles/catalogue/muscle.md#impaler2) · [Apocalypse Imperator](../../gta-v/vehicles/catalogue/muscle.md#imperator) · [Apocalypse Issi](../../gta-v/vehicles/catalogue/compacts.md#issi4) · [Apocalypse Sasquatch](../../gta-v/vehicles/catalogue/off-road.md#monster3) · [Apocalypse Scarab](../../gta-v/vehicles/catalogue/military.md#scarab) · [Apocalypse Slamvan](../../gta-v/vehicles/catalogue/muscle.md#slamvan4) · [Apocalypse ZR380](../../gta-v/vehicles/catalogue/sports.md#zr380) · [Clique](../../gta-v/vehicles/catalogue/muscle.md#clique) · [Deveste Eight](../../gta-v/vehicles/catalogue/super.md#deveste) · [Deviant](../../gta-v/vehicles/catalogue/muscle.md#deviant) · [Future Shock Bruiser](../../gta-v/vehicles/catalogue/off-road.md#bruiser2) · [Future Shock Brutus](../../gta-v/vehicles/catalogue/off-road.md#brutus2) · [Future Shock Cerberus](../../gta-v/vehicles/catalogue/commercial.md#cerberus2) · [Future Shock Deathbike](../../gta-v/vehicles/catalogue/motorcycles.md#deathbike2) · [Future Shock Dominator](../../gta-v/vehicles/catalogue/muscle.md#dominator5) · [Future Shock Impaler](../../gta-v/vehicles/catalogue/muscle.md#impaler3) · [Future Shock Imperator](../../gta-v/vehicles/catalogue/muscle.md#imperator2) · [Future Shock Issi](../../gta-v/vehicles/catalogue/compacts.md#issi5) · [Future Shock Sasquatch](../../gta-v/vehicles/catalogue/off-road.md#monster4) · [Future Shock Scarab](../../gta-v/vehicles/catalogue/military.md#scarab2) · [Future Shock Slamvan](../../gta-v/vehicles/catalogue/muscle.md#slamvan5) · [Future Shock ZR380](../../gta-v/vehicles/catalogue/sports.md#zr3802) · [Impaler](../../gta-v/vehicles/catalogue/muscle.md#impaler) · [Itali GTO](../../gta-v/vehicles/catalogue/sports.md#italigto) · [Nightmare Bruiser](../../gta-v/vehicles/catalogue/off-road.md#bruiser3) · [Nightmare Brutus](../../gta-v/vehicles/catalogue/off-road.md#brutus3) · [Nightmare Cerberus](../../gta-v/vehicles/catalogue/commercial.md#cerberus3) · [Nightmare Deathbike](../../gta-v/vehicles/catalogue/motorcycles.md#deathbike3) · [Nightmare Dominator](../../gta-v/vehicles/catalogue/muscle.md#dominator6) · [Nightmare Impaler](../../gta-v/vehicles/catalogue/muscle.md#impaler4) · [Nightmare Imperator](../../gta-v/vehicles/catalogue/muscle.md#imperator3) · [Nightmare Issi](../../gta-v/vehicles/catalogue/compacts.md#issi6) · [Nightmare Sasquatch](../../gta-v/vehicles/catalogue/off-road.md#monster5) · [Nightmare Scarab](../../gta-v/vehicles/catalogue/military.md#scarab3) · [Nightmare Slamvan](../../gta-v/vehicles/catalogue/muscle.md#slamvan6) · [Nightmare ZR380](../../gta-v/vehicles/catalogue/sports.md#zr3803) · [RC Bandito](../../gta-v/vehicles/catalogue/off-road.md#rcbandito) · [Schlagen GT](../../gta-v/vehicles/catalogue/sports.md#schlagen) · [Toros](../../gta-v/vehicles/catalogue/suvs.md#toros) · [Tulip](../../gta-v/vehicles/catalogue/muscle.md#tulip) · [Vamos](../../gta-v/vehicles/catalogue/muscle.md#vamos)

**Armes (3):** [Unholy Hellbringer](../../gta-v/weapons/details/weapon_raycarbine.md) · [Up-n-Atomizer](../../gta-v/weapons/details/weapon_raypistol.md) · [Widowmaker](../../gta-v/weapons/details/weapon_rayminigun.md)

**Peds:** [4](../../gta-v/characters/index.md)

**IPL:** [5](../../gta-v/places/ipls/mpchristmas2018.md)

<h3 id="build-2060-mpvinewood">The Diamond Casino &amp; Resort (dans 2060) · 2019</h3>

**Véhicules (22):** [8F Drafter](../../gta-v/vehicles/catalogue/sports.md#drafter) · [Caracara 4x4](../../gta-v/vehicles/catalogue/off-road.md#caracara2) · [Dynasty](../../gta-v/vehicles/catalogue/sports-classics.md#dynasty) · [Emerus](../../gta-v/vehicles/catalogue/super.md#emerus) · [Gauntlet Classic](../../gta-v/vehicles/catalogue/muscle.md#gauntlet3) · [Gauntlet Hellfire](../../gta-v/vehicles/catalogue/muscle.md#gauntlet4) · [Hellion](../../gta-v/vehicles/catalogue/off-road.md#hellion) · [Issi Sport](../../gta-v/vehicles/catalogue/sports.md#issi7) · [Jugular](../../gta-v/vehicles/catalogue/sports.md#jugular) · [Krieger](../../gta-v/vehicles/catalogue/super.md#krieger) · [Locust](../../gta-v/vehicles/catalogue/sports.md#locust) · [Nebula Turbo](../../gta-v/vehicles/catalogue/sports-classics.md#nebula) · [Neo](../../gta-v/vehicles/catalogue/sports.md#neo) · [Novak](../../gta-v/vehicles/catalogue/suvs.md#novak) · [Paragon R](../../gta-v/vehicles/catalogue/sports.md#paragon) · [Paragon R (Armored)](../../gta-v/vehicles/catalogue/sports.md#paragon2) · [Peyote Gasser](../../gta-v/vehicles/catalogue/muscle.md#peyote2) · [Rampant Rocket](../../gta-v/vehicles/catalogue/motorcycles.md#rrocket) · [S80RR](../../gta-v/vehicles/catalogue/super.md#s80) · [Thrax](../../gta-v/vehicles/catalogue/super.md#thrax) · [Zion Classic](../../gta-v/vehicles/catalogue/sports-classics.md#zion3) · [Zorrusso](../../gta-v/vehicles/catalogue/super.md#zorrusso)

**Peds:** [37](../../gta-v/characters/index.md)

**IPL:** [8](../../gta-v/places/ipls/mpvinewood.md)

<h3 id="build-2060-mpheist3">The Diamond Casino Heist (dans 2060) · 2019</h3>

**Véhicules (20):** [Asbo](../../gta-v/vehicles/catalogue/compacts.md#asbo) · [Blista Kanjo](../../gta-v/vehicles/catalogue/compacts.md#kanjo) · [Drift Yosemite](../../gta-v/vehicles/catalogue/muscle.md#yosemite2) · [Everon](../../gta-v/vehicles/catalogue/off-road.md#everon) · [Furia](../../gta-v/vehicles/catalogue/super.md#furia) · [Imorgon](../../gta-v/vehicles/catalogue/sports.md#imorgon) · [Invade and Persuade Tank](../../gta-v/vehicles/catalogue/military.md#minitank) · [JB 700W](../../gta-v/vehicles/catalogue/sports-classics.md#jb7002) · [Komoda](../../gta-v/vehicles/catalogue/sports.md#komoda) · [Outlaw](../../gta-v/vehicles/catalogue/off-road.md#outlaw) · [PR4](../../gta-v/vehicles/catalogue/open-wheel.md#formula) · [R88](../../gta-v/vehicles/catalogue/open-wheel.md#formula2) · [Rebla GTS](../../gta-v/vehicles/catalogue/suvs.md#rebla) · [Retinue Mk II](../../gta-v/vehicles/catalogue/sports-classics.md#retinue2) · [Stryder](../../gta-v/vehicles/catalogue/motorcycles.md#stryder) · [Sugoi](../../gta-v/vehicles/catalogue/sports.md#sugoi) · [Sultan Classic](../../gta-v/vehicles/catalogue/sports.md#sultan2) · [V-STR](../../gta-v/vehicles/catalogue/sports.md#vstr) · [Vagrant](../../gta-v/vehicles/catalogue/off-road.md#vagrant) · [Zhaba](../../gta-v/vehicles/catalogue/off-road.md#zhaba)

**Armes (3):** [Ceramic Pistol](../../gta-v/weapons/details/weapon_ceramicpistol.md) · [Hazardous Jerry Can](../../gta-v/weapons/details/weapon_hazardcan.md) · [Navy Revolver](../../gta-v/weapons/details/weapon_navyrevolver.md)

**Peds:** [17](../../gta-v/characters/index.md)

**IPL:** [4](../../gta-v/places/ipls/index.md)

<h3 id="build-2060">2060 · Los Santos Summer Special · 2020</h3>

**Véhicules (15):** [Beater Dukes](../../gta-v/vehicles/catalogue/muscle.md#dukes3) · [BR8](../../gta-v/vehicles/catalogue/open-wheel.md#openwheel1) · [Club](../../gta-v/vehicles/catalogue/compacts.md#club) · [Coquette D10](../../gta-v/vehicles/catalogue/sports.md#coquette4) · [DR1](../../gta-v/vehicles/catalogue/open-wheel.md#openwheel2) · [Gauntlet Classic Custom](../../gta-v/vehicles/catalogue/muscle.md#gauntlet5) · [Glendale Custom](../../gta-v/vehicles/catalogue/sedans.md#glendale2) · [Landstalker XL](../../gta-v/vehicles/catalogue/suvs.md#landstalker2) · [Manana Custom](../../gta-v/vehicles/catalogue/muscle.md#manana2) · [Penumbra FF](../../gta-v/vehicles/catalogue/sports.md#penumbra2) · [Peyote Custom](../../gta-v/vehicles/catalogue/sports-classics.md#peyote3) · [Seminole Frontier](../../gta-v/vehicles/catalogue/suvs.md#seminole2) · [Tigon](../../gta-v/vehicles/catalogue/super.md#tigon) · [Yosemite Rancher](../../gta-v/vehicles/catalogue/off-road.md#yosemite3) · [Youga Classic 4x4](../../gta-v/vehicles/catalogue/vans.md#youga3)

**IPL:** [2](../../gta-v/places/ipls/index.md)

<h3 id="build-2189">2189 · Cayo Perico Heist · 2020</h3>

**Véhicules (21):** [Annihilator Stealth](../../gta-v/vehicles/catalogue/helicopters.md#annihilator2) · [Avisa](../../gta-v/vehicles/catalogue/boats.md#avisa) · [Brioso 300](../../gta-v/vehicles/catalogue/compacts.md#brioso2) · [Itali RSX](../../gta-v/vehicles/catalogue/sports.md#italirsx) · [Kosatka](../../gta-v/vehicles/catalogue/boats.md#kosatka) · [Kurtz 31 Patrol Boat](../../gta-v/vehicles/catalogue/boats.md#patrolboat) · [Longfin](../../gta-v/vehicles/catalogue/boats.md#longfin) · [Manchez Scout](../../gta-v/vehicles/catalogue/motorcycles.md#manchez2) · [RO-86 Alkonost](../../gta-v/vehicles/catalogue/planes.md#alkonost) · [Slamtruck](../../gta-v/vehicles/catalogue/utility.md#slamtruck) · [Sparrow](../../gta-v/vehicles/catalogue/helicopters.md#seasparrow2) · [Sparrow](../../gta-v/vehicles/catalogue/helicopters.md#seasparrow3) · [Squaddie](../../gta-v/vehicles/catalogue/suvs.md#squaddie) · [Toreador](../../gta-v/vehicles/catalogue/sports-classics.md#toreador) · [Verus](../../gta-v/vehicles/catalogue/off-road.md#verus) · [Vetir](../../gta-v/vehicles/catalogue/military.md#vetir) · [Veto Classic](../../gta-v/vehicles/catalogue/sports.md#veto) · [Veto Modern](../../gta-v/vehicles/catalogue/sports.md#veto2) · [Weaponized Dinghy](../../gta-v/vehicles/catalogue/boats.md#dinghy5) · [Weevil](../../gta-v/vehicles/catalogue/compacts.md#weevil) · [Winky](../../gta-v/vehicles/catalogue/off-road.md#winky)

**Armes (3):** [Combat Shotgun](../../gta-v/weapons/details/weapon_combatshotgun.md) · [Military Rifle](../../gta-v/weapons/details/weapon_militaryrifle.md) · [Perico Pistol](../../gta-v/weapons/details/weapon_gadgetpistol.md)

**Peds:** [49](../../gta-v/characters/index.md)

**IPL:** [125](../../gta-v/places/ipls/mpheist4.md)

<h3 id="build-2372">2372 · Los Santos Tuners · 2021</h3>

**Véhicules (18):** [Calico GTF](../../gta-v/vehicles/catalogue/sports.md#calico) · [Comet S2](../../gta-v/vehicles/catalogue/sports.md#comet6) · [Cypher](../../gta-v/vehicles/catalogue/sports.md#cypher) · [Dominator ASP](../../gta-v/vehicles/catalogue/muscle.md#dominator7) · [Dominator GTT](../../gta-v/vehicles/catalogue/muscle.md#dominator8) · [Euros](../../gta-v/vehicles/catalogue/sports.md#euros) · [Freight Train](../../gta-v/vehicles/catalogue/trains.md#freightcar2) · [Futo GTX](../../gta-v/vehicles/catalogue/sports.md#futo2) · [Growler](../../gta-v/vehicles/catalogue/sports.md#growler) · [Jester RR](../../gta-v/vehicles/catalogue/sports.md#jester4) · [Previon](../../gta-v/vehicles/catalogue/coupes.md#previon) · [Remus](../../gta-v/vehicles/catalogue/sports.md#remus) · [RT3000](../../gta-v/vehicles/catalogue/sports.md#rt3000) · [Sultan RS Classic](../../gta-v/vehicles/catalogue/sports.md#sultan3) · [Tailgater S](../../gta-v/vehicles/catalogue/sedans.md#tailgater2) · [Vectre](../../gta-v/vehicles/catalogue/sports.md#vectre) · [Warrener HKR](../../gta-v/vehicles/catalogue/sedans.md#warrener2) · [ZR350](../../gta-v/vehicles/catalogue/sports.md#zr350)

**Peds:** [21](../../gta-v/characters/index.md)

**IPL:** [7](../../gta-v/places/ipls/mptuner.md)

<h3 id="build-2545">2545 · The Contract · 2021</h3>

**Véhicules (17):** [Astron](../../gta-v/vehicles/catalogue/suvs.md#astron) · [Baller ST](../../gta-v/vehicles/catalogue/suvs.md#baller7) · [Buffalo STX](../../gta-v/vehicles/catalogue/muscle.md#buffalo4) · [Champion](../../gta-v/vehicles/catalogue/super.md#champion) · [Cinquemila](../../gta-v/vehicles/catalogue/sedans.md#cinquemila) · [Comet S2 Cabrio](../../gta-v/vehicles/catalogue/sports.md#comet7) · [Deity](../../gta-v/vehicles/catalogue/sedans.md#deity) · [Granger 3600LX](../../gta-v/vehicles/catalogue/suvs.md#granger2) · [I-Wagen](../../gta-v/vehicles/catalogue/suvs.md#iwagen) · [Ignus](../../gta-v/vehicles/catalogue/super.md#ignus) · [Jubilee](../../gta-v/vehicles/catalogue/suvs.md#jubilee) · [Mule](../../gta-v/vehicles/catalogue/commercial.md#mule5) · [Patriot Mil-Spec](../../gta-v/vehicles/catalogue/off-road.md#patriot3) · [Reever](../../gta-v/vehicles/catalogue/motorcycles.md#reever) · [Shinobi](../../gta-v/vehicles/catalogue/motorcycles.md#shinobi) · [Youga Custom](../../gta-v/vehicles/catalogue/vans.md#youga4) · [Zeno](../../gta-v/vehicles/catalogue/super.md#zeno)

**Armes (4):** [Compact EMP Launcher](../../gta-v/weapons/details/weapon_emplauncher.md) · [Fertilizer Can](../../gta-v/weapons/details/weapon_fertilizercan.md) · [Heavy Rifle](../../gta-v/weapons/details/weapon_heavyrifle.md) · [Stun Gun](../../gta-v/weapons/details/weapon_stungun_mp.md)

**Peds:** [49](../../gta-v/characters/index.md)

**IPL:** [19](../../gta-v/places/ipls/mpsecurity.md)

<h3 id="build-2612">2612 · mpg9ec · 2022</h3>

**Véhicules (5, Enhanced seulement):** [Arbiter GT](../../gta-v/vehicles/catalogue/muscle.md#arbitergt) · [Astron Custom](../../gta-v/vehicles/catalogue/suvs.md#astron2) · [Cyclone II](../../gta-v/vehicles/catalogue/super.md#cyclone2) · [S95](../../gta-v/vehicles/catalogue/sports.md#s95) · [Weaponized Ignus](../../gta-v/vehicles/catalogue/super.md#ignus2)

<h3 id="build-2699">2699 · The Criminal Enterprises · 2022</h3>

**Véhicules (18):** [10F](../../gta-v/vehicles/catalogue/sports.md#tenf) · [10F Widebody](../../gta-v/vehicles/catalogue/sports.md#tenf2) · [Brioso 300 Widebody](../../gta-v/vehicles/catalogue/compacts.md#brioso3) · [Conada](../../gta-v/vehicles/catalogue/helicopters.md#conada) · [Corsita](../../gta-v/vehicles/catalogue/sports.md#corsita) · [Draugur](../../gta-v/vehicles/catalogue/off-road.md#draugur) · [Greenwood](../../gta-v/vehicles/catalogue/muscle.md#greenwood) · [Kanjo SJ](../../gta-v/vehicles/catalogue/coupes.md#kanjosj) · [LM87](../../gta-v/vehicles/catalogue/super.md#lm87) · [Omnis e-GT](../../gta-v/vehicles/catalogue/sports.md#omnisegt) · [Postlude](../../gta-v/vehicles/catalogue/coupes.md#postlude) · [Rhinehart](../../gta-v/vehicles/catalogue/sedans.md#rhinehart) · [Ruiner ZZ-8](../../gta-v/vehicles/catalogue/muscle.md#ruiner4) · [Sentinel Classic Widebody](../../gta-v/vehicles/catalogue/sports.md#sentinel4) · [SM722](../../gta-v/vehicles/catalogue/sports.md#sm722) · [Torero XO](../../gta-v/vehicles/catalogue/super.md#torero2) · [Vigero ZX](../../gta-v/vehicles/catalogue/muscle.md#vigero2) · [Weevil Custom](../../gta-v/vehicles/catalogue/muscle.md#weevil2)

**Armes (3):** [Metal Detector](../../gta-v/weapons/details/weapon_metaldetector.md) · [Precision Rifle](../../gta-v/weapons/details/weapon_precisionrifle.md) · [Service Carbine](../../gta-v/weapons/details/weapon_tacticalrifle.md)

**Peds:** [9](../../gta-v/characters/index.md)

**IPL:** [1](../../gta-v/places/ipls/index.md)

<h3 id="build-2802">2802 · Los Santos Drug Wars · 2022</h3>

**Véhicules (17):** [300R](../../gta-v/vehicles/catalogue/sports.md#r300) · [Boor](../../gta-v/vehicles/catalogue/off-road.md#boor) · [Brickade 6x6](../../gta-v/vehicles/catalogue/service.md#brickade2) · [Broadway](../../gta-v/vehicles/catalogue/muscle.md#broadway) · [Cargo Plane](../../gta-v/vehicles/catalogue/planes.md#cargoplane2) · [Entity MT](../../gta-v/vehicles/catalogue/super.md#entity3) · [Eudora](../../gta-v/vehicles/catalogue/muscle.md#eudora) · [Hotring Everon](../../gta-v/vehicles/catalogue/sports.md#everon2) · [Issi Rally](../../gta-v/vehicles/catalogue/suvs.md#issi8) · [Journey II](../../gta-v/vehicles/catalogue/vans.md#journey2) · [Manchez Scout C](../../gta-v/vehicles/catalogue/motorcycles.md#manchez3) · [Panthere](../../gta-v/vehicles/catalogue/sports.md#panthere) · [Powersurge](../../gta-v/vehicles/catalogue/motorcycles.md#powersurge) · [Surfer Custom](../../gta-v/vehicles/catalogue/vans.md#surfer3) · [Tahoma Coupe](../../gta-v/vehicles/catalogue/muscle.md#tahoma) · [Tulip M-100](../../gta-v/vehicles/catalogue/muscle.md#tulip2) · [Virtue](../../gta-v/vehicles/catalogue/super.md#virtue)

**Armes (4):** [Acid Package](../../gta-v/weapons/details/weapon_acidpackage.md) · [Candy Cane](../../gta-v/weapons/details/weapon_candycane.md) · [Railgun](../../gta-v/weapons/details/weapon_railgunxm3.md) · [WM 29 Pistol](../../gta-v/weapons/details/weapon_pistolxm3.md)

**Peds:** [27](../../gta-v/characters/index.md)

**IPL:** [10](../../gta-v/places/ipls/mpchristmas3.md)

<h3 id="build-2944">2944 · San Andreas Mercenaries · 2023</h3>

**Véhicules (17):** [Avenger](../../gta-v/vehicles/catalogue/planes.md#avenger3) · [Avenger](../../gta-v/vehicles/catalogue/planes.md#avenger4) · [Brigham](../../gta-v/vehicles/catalogue/muscle.md#brigham) · [Buffalo EVX](../../gta-v/vehicles/catalogue/muscle.md#buffalo5) · [Clique Wagon](../../gta-v/vehicles/catalogue/muscle.md#clique2) · [F-160 Raiju](../../gta-v/vehicles/catalogue/planes.md#raiju) · [Hotring Hellfire](../../gta-v/vehicles/catalogue/sports.md#gauntlet6) · [Inductor](../../gta-v/vehicles/catalogue/cycles.md#inductor) · [Itali GTO Stinger TT](../../gta-v/vehicles/catalogue/sports.md#stingertt) · [Junk Energy Inductor](../../gta-v/vehicles/catalogue/cycles.md#inductor2) · [La Coureuse](../../gta-v/vehicles/catalogue/sports.md#coureur) · [MonstroCiti](../../gta-v/vehicles/catalogue/off-road.md#monstrociti) · [Ratel](../../gta-v/vehicles/catalogue/off-road.md#ratel) · [Speedo Custom](../../gta-v/vehicles/catalogue/vans.md#speedo5) · [Streamer216](../../gta-v/vehicles/catalogue/planes.md#streamer216) · [Walton L35](../../gta-v/vehicles/catalogue/off-road.md#l35) · [Weaponized Conada](../../gta-v/vehicles/catalogue/helicopters.md#conada2)

**Armes (1):** [Tactical SMG](../../gta-v/weapons/details/weapon_tecpistol.md)

**Peds:** [11](../../gta-v/characters/index.md)

**IPL:** [1](../../gta-v/places/ipls/index.md)

<h3 id="build-3095">3095 · The Chop Shop · 2023</h3>

**Véhicules (33):** [Aleutian](../../gta-v/vehicles/catalogue/suvs.md#aleutian) · [Asterope GZ](../../gta-v/vehicles/catalogue/sedans.md#asterope2) · [Baller ST-D](../../gta-v/vehicles/catalogue/suvs.md#baller8) · [Benson (Cluckin' Bell)](../../gta-v/vehicles/catalogue/commercial.md#benson2) · [Boat Trailer](../../gta-v/vehicles/catalogue/utility.md#boattrailer2) · [Boat Trailer](../../gta-v/vehicles/catalogue/utility.md#boattrailer3) · [Boxville (LSDS)](../../gta-v/vehicles/catalogue/vans.md#boxville6) · [Cavalcade XL](../../gta-v/vehicles/catalogue/suvs.md#cavalcade3) · [Dominator GT](../../gta-v/vehicles/catalogue/muscle.md#dominator9) · [Dorado](../../gta-v/vehicles/catalogue/suvs.md#dorado) · [Drift Tampa](../../gta-v/vehicles/catalogue/sports.md#drifttampa) · [Drift Yosemite](../../gta-v/vehicles/catalogue/muscle.md#driftyosemite) · [Euros](../../gta-v/vehicles/catalogue/sports.md#drifteuros) · [FR36](../../gta-v/vehicles/catalogue/coupes.md#driftfr36) · [FR36](../../gta-v/vehicles/catalogue/coupes.md#fr36) · [Freight Train](../../gta-v/vehicles/catalogue/trains.md#freight2) · [Futo GTX](../../gta-v/vehicles/catalogue/sports.md#driftfuto) · [Gauntlet Interceptor](../../gta-v/vehicles/catalogue/emergency.md#polgauntlet) · [Impaler LX](../../gta-v/vehicles/catalogue/muscle.md#impaler6) · [Impaler SZ](../../gta-v/vehicles/catalogue/muscle.md#impaler5) · [Jester RR](../../gta-v/vehicles/catalogue/sports.md#driftjester) · [Phantom](../../gta-v/vehicles/catalogue/commercial.md#phantom4) · [Remus](../../gta-v/vehicles/catalogue/sports.md#driftremus) · [Stanier LE Cruiser](../../gta-v/vehicles/catalogue/emergency.md#police5) · [Terminus](../../gta-v/vehicles/catalogue/off-road.md#terminus) · [Tow Truck](../../gta-v/vehicles/catalogue/utility.md#towtruck3) · [Tow Truck](../../gta-v/vehicles/catalogue/utility.md#towtruck4) · [Trailer](../../gta-v/vehicles/catalogue/utility.md#trailers5) · [Trailer](../../gta-v/vehicles/catalogue/utility.md#tvtrailer2) · [Turismo Omaggio](../../gta-v/vehicles/catalogue/super.md#turismo3) · [Vigero ZX Convertible](../../gta-v/vehicles/catalogue/muscle.md#vigero3) · [Vivanite](../../gta-v/vehicles/catalogue/suvs.md#vivanite) · [ZR350](../../gta-v/vehicles/catalogue/sports.md#driftzr350)

**Armes (3):** [Battle Rifle](../../gta-v/weapons/details/weapon_battlerifle.md) · [Hacking Device](../../gta-v/weapons/details/weapon_hackingdevice.md) · [Snowball Launcher](../../gta-v/weapons/details/weapon_snowlauncher.md)

**Peds:** [22](../../gta-v/characters/index.md)

**IPL:** [14](../../gta-v/places/ipls/mp2023_02.md)

<h3 id="build-3258">3258 · Bottom Dollar Bounties · 2024</h3>

**Véhicules (21):** [Burrito (Bail Enforcement)](../../gta-v/vehicles/catalogue/emergency.md#policet3) · [Castigator](../../gta-v/vehicles/catalogue/suvs.md#castigator) · [Coquette D1](../../gta-v/vehicles/catalogue/sports-classics.md#coquette5) · [Cypher](../../gta-v/vehicles/catalogue/sports.md#driftcypher) · [Dominator FX](../../gta-v/vehicles/catalogue/muscle.md#dominator10) · [Dominator FX Interceptor](../../gta-v/vehicles/catalogue/emergency.md#poldominator10) · [Dorado Cruiser](../../gta-v/vehicles/catalogue/emergency.md#poldorado) · [Envisage](../../gta-v/vehicles/catalogue/sports.md#envisage) · [Euros X32](../../gta-v/vehicles/catalogue/coupes.md#eurosx32) · [Greenwood Cruiser](../../gta-v/vehicles/catalogue/emergency.md#polgreenwood) · [Impaler LX Cruiser](../../gta-v/vehicles/catalogue/emergency.md#polimpaler6) · [Impaler SZ Cruiser](../../gta-v/vehicles/catalogue/emergency.md#polimpaler5) · [Nebula Turbo](../../gta-v/vehicles/catalogue/sports-classics.md#driftnebula) · [Niobe](../../gta-v/vehicles/catalogue/sports.md#niobe) · [Paragon S](../../gta-v/vehicles/catalogue/sports.md#paragon3) · [Pipistrello](../../gta-v/vehicles/catalogue/super.md#pipistrello) · [Pizza Boy](../../gta-v/vehicles/catalogue/motorcycles.md#pizzaboy) · [Sentinel Classic Widebody](../../gta-v/vehicles/catalogue/sports.md#driftsentinel) · [Vorschlaghammer](../../gta-v/vehicles/catalogue/sedans.md#driftvorschlag) · [Vorschlaghammer](../../gta-v/vehicles/catalogue/sedans.md#vorschlaghammer) · [Yosemite 1500](../../gta-v/vehicles/catalogue/off-road.md#yosemite1500)

**Armes (1):** [The Shocker](../../gta-v/weapons/details/weapon_stunrod.md)

**Peds:** [15](../../gta-v/characters/index.md)

**IPL:** [15](../../gta-v/places/ipls/mp2024_01.md)

<h3 id="build-3407">3407 · Agents of Sabotage · 2024</h3>

**Véhicules (18):** [Banshee GTS](../../gta-v/vehicles/catalogue/sports.md#banshee3) · [Caracara Pursuit](../../gta-v/vehicles/catalogue/emergency.md#polcaracara) · [Chavos V6](../../gta-v/vehicles/catalogue/sedans.md#chavosv6) · [Cheburek](../../gta-v/vehicles/catalogue/sports-classics.md#driftcheburek) · [Coquette D10 Pursuit](../../gta-v/vehicles/catalogue/emergency.md#polcoquette4) · [Coquette D5](../../gta-v/vehicles/catalogue/sports.md#coquette6) · [DH-7 Iron Mule](../../gta-v/vehicles/catalogue/helicopters.md#cargobob5) · [Duster 300-H](../../gta-v/vehicles/catalogue/planes.md#duster2) · [Firebolt ASP](../../gta-v/vehicles/catalogue/off-road.md#firebolt) · [Freight Train](../../gta-v/vehicles/catalogue/trains.md#freightcar3) · [Futo](../../gta-v/vehicles/catalogue/sports.md#driftfuto2) · [Jester Classic](../../gta-v/vehicles/catalogue/sports-classics.md#driftjester3) · [Jester RR Widebody](../../gta-v/vehicles/catalogue/sports.md#jester5) · [Outreach Faction](../../gta-v/vehicles/catalogue/emergency.md#polfaction2) · [Terminus Patrol](../../gta-v/vehicles/catalogue/emergency.md#polterminus) · [Titan 250 D](../../gta-v/vehicles/catalogue/planes.md#titan2) · [Uranus LozSpeed](../../gta-v/vehicles/catalogue/sports-classics.md#uranus) · [Youga Custom](../../gta-v/vehicles/catalogue/vans.md#youga5)

**Peds:** [10](../../gta-v/characters/index.md)

**IPL:** [8](../../gta-v/places/ipls/mp2024_02.md)

<h3 id="build-3570">3570 · Money Fronts · 2025</h3>

**Véhicules (19):** [Bobcat Security Stockade](../../gta-v/vehicles/catalogue/commercial.md#stockade4) · [Chavos V6](../../gta-v/vehicles/catalogue/sedans.md#driftchavosv6) · [Custom Flatbed](../../gta-v/vehicles/catalogue/industrial.md#flatbed2) · [Dominator FX](../../gta-v/vehicles/catalogue/muscle.md#driftdominator10) · [Drift Walton L35](../../gta-v/vehicles/catalogue/off-road.md#driftl352) · [Everon RS](../../gta-v/vehicles/catalogue/suvs.md#everon3) · [Gauntlet Hellfire](../../gta-v/vehicles/catalogue/muscle.md#driftgauntlet4) · [Hardy](../../gta-v/vehicles/catalogue/sedans.md#drifthardy) · [Hardy](../../gta-v/vehicles/catalogue/sedans.md#hardy) · [Higgins Helitours Maverick](../../gta-v/vehicles/catalogue/helicopters.md#maverick2) · [LSCM Cheetah Classic](../../gta-v/vehicles/catalogue/sports-classics.md#cheetah3) · [Minimus](../../gta-v/vehicles/catalogue/sedans.md#minimus) · [Police Bike](../../gta-v/vehicles/catalogue/emergency.md#policeb2) · [Rapid GT X](../../gta-v/vehicles/catalogue/sports.md#rapidgt4) · [Sentinel GTS](../../gta-v/vehicles/catalogue/sports.md#sentinel5) · [Suzume](../../gta-v/vehicles/catalogue/super.md#suzume) · [Tampa GT](../../gta-v/vehicles/catalogue/muscle.md#tampa4) · [Walton L35 Stock](../../gta-v/vehicles/catalogue/off-road.md#l352) · [Woodlander](../../gta-v/vehicles/catalogue/suvs.md#woodlander)

**Peds:** [18](../../gta-v/characters/index.md)

**IPL:** [9](../../gta-v/places/ipls/mp2025_01.md)

<h3 id="build-3751">3751 · A Safehouse in the Hills · 2025</h3>

**Véhicules (15):** [Astrale](../../gta-v/vehicles/catalogue/sports-classics.md#astrale) · [Buffalo Cruiser](../../gta-v/vehicles/catalogue/emergency.md#polbuffalo) · [Buffalo STX Pursuit](../../gta-v/vehicles/catalogue/emergency.md#polbuffalo6) · [Dominator GT](../../gta-v/vehicles/catalogue/muscle.md#driftdominator9) · [FMJ MK V](../../gta-v/vehicles/catalogue/super.md#fmj2) · [GT750](../../gta-v/vehicles/catalogue/sports-classics.md#gt750) · [Itali Classic](../../gta-v/vehicles/catalogue/sports-classics.md#itali2) · [Keitora](../../gta-v/vehicles/catalogue/utility.md#driftkeitora) · [Keitora](../../gta-v/vehicles/catalogue/utility.md#keitora) · [Luiva](../../gta-v/vehicles/catalogue/super.md#luiva) · [RT3000](../../gta-v/vehicles/catalogue/sports.md#driftrt3000) · [Sentinel XS](../../gta-v/vehicles/catalogue/coupes.md#driftsentinel2) · [Sentinel XS4](../../gta-v/vehicles/catalogue/sedans.md#sentinel6) · [Vivanite](../../gta-v/vehicles/catalogue/service.md#vivanite2) · [X-treme](../../gta-v/vehicles/catalogue/super.md#xtreme)

**Peds:** [12](../../gta-v/characters/index.md)

**IPL:** [20](../../gta-v/places/ipls/mp2025_02.md)

<small>Sources: [Cfx: server commands (sv_enforceGameBuild, sv_replaceExeToSwitchBuilds)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: GET_GAME_BUILD_NUMBER](https://docs.fivem.net/natives/?_0x804B9F7B), [Cfx: resource manifest (gameBuild constraint)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [GTABase: GTA Online title updates (release years)](https://www.gtabase.com/grand-theft-auto-v/title-updates/). Consulté le 2026-12-13.</small>
