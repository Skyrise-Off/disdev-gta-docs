---
title: "Begreber"
parent: "Udviklerguide"
grand_parent: "Steder"
nav_order: 1
permalink: "/da/gta-v/places/guide/concepts.html"
description: "Du vil møde seks ord i enhver tråd om IPL'er eller interiører: IPL, interiør, entity set, MLO, ytyp og archetype. At forveksle dem er den første årsag til…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Begreber

Du vil møde seks ord i enhver tråd om IPL'er eller interiører: IPL, interiør, entity set, MLO, ytyp og archetype. At forveksle dem er den første årsag til "det virker på min server, men ikke på din". Denne side giver hvert ord én præcis betydning, viser, hvordan de hænger sammen, og slutter med reglerne for spilbuilds, som afgør, om et interiør overhovedet findes.

> Kun verificerede fakta. Alt, vi ikke kunne bekræfte i spildataene, FiveM-dokumentationen eller kørende kode, er markeret **endnu ikke verificeret**.

## Ordforrådet

| Ord | Hvad det er | Hvordan du rører ved det fra Lua |
|---|---|---|
| **IPL** | En navngivet kortfil, som spillet streamer ind. At indlæse den tilføjer (eller, for "remove"-IPL'er, fjerner) kortindhold: en interiørplacering, en facade, props, en LOD-rettelse. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (client) |
| **Interiør** | Et runtime-objekt, spillet bygger ud fra en interiørdefinition i kortet. Du henviser til det med et heltal, **interiør-id** (et handle). `0` betyder "ingen / udenfor". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (client) |
| **Rum** | En underopdeling af et interiør (stue, badeværelse). Rum har et indeks og en navnehash inde i ét interiør. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | En navngivet gruppe af props, vægge eller møbler, der hører til ét interiør og kan slås til eller fra under kørsel (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | "Map LOcation"-interiør: filformatet for et interiør med rum, portaler og egen kollision. Rockstars interiører er MLO'er; det er dem, du køber hos kortmagere, også. | Du kalder det ikke; du streamer det (mappen `stream/` i resourcen) |
| **ytyp / archetype** | En `.ytyp`-fil deklarerer **archetypes**: de definitioner (navn, model, flag), spillet bruger til at bygge kortobjekter, en MLO inklusive. En kortplacering (`.ymap` eller en IPL) peger så på en archetype ved navn. | `GetInteriorLocationAndNamehash` returnerer archetype-navnehashen for et interiør |

FiveM's asset-manual beskriver samme forhold mellem ytyp og archetype set fra kortmagerens side: en ytyp oprettes i værktøjet, archetypes tilføjes til den, og placerede entities vælger en archetype ved navn ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Sådan hænger de sammen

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

Parringen "IPL-navn + archetype-navn" ovenfor stammer fra posten `biker.clubhouse.1` i DisDev IPL-kataloget (`mpbiker.json`: `ipls.base` og `archetype`), som er kontrolleret mod spillet. IPL-listens data indeholder også MLO-navnet for hver placerings-IPL (DisDev IPL-designnoter, §1, kilde D1).

## Interiør-id kontra rum

**Interiør-id'et** identificerer hele interiøret. Et **rum** findes kun i forhold til et interiør:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Tilpasset fra eksemplet i [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) og `GetInteriorRoomName.md`.)

Rum har betydning for effekter på rumniveau som en timecycle-modifier: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` og derefter `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Hardcode aldrig et interiør-id.** DisDev IPL-undersøgelsen læste koden i den mest brugte loader og fandt id'er skrevet som literals (`interiorId = 246273`). Id'erne afhænger af builden og af indlæsningsrækkefølgen, og loaderens issue-tracker har rapporter om ødelagte interiører efter nye spilbuilds (issue 183 og 186 i det projekt). Den sandsynlige årsag er netop disse literals (DisDev IPL-designnoter, §2.6 punkt 1 og §2.7; "sandsynlig", ikke bevist). Slå id'et op under kørsel med `GetInteriorAtCoords(x, y, z)` og en koordinat inde i interiøret (se side 3).

## Hvorfor nogle interiører findes uden nogen IPL

Ikke alle interiører slås til af en IPL. To tilfælde er verificeret:

1. **Interiører, der er en del af grundkortet.** De tre hovedpersoners hjem, den førstes garage og andre har ingen IPL at anmode om. I DisDev-kataloget er de poster med en tom IPL-liste (`"ipls": { "base": [], "byStyle": {} }`) og kun en archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) i `data/basegame.json`. De findes, så snart verdenen streames ind; entity sets inde i dem kan stadig skiftes.
2. **Interiører tilføjet af en brugerdefineret MLO-resource.** En map-resource, der streamer en `.ytyp` og `.ymap`, opretter sit interiør uden nogen IPL (det står ikke i spillets IPL-liste). Se side 5 for, hvad der sker, når en sådan MLO står, hvor et spilinteriør ville stå.

Omvendt kan en katalogpost have **slet ingen entity set** og kun bestå af IPL'er (en facade, et skilt, en kortrettelse). DisDev-koden håndterer det ved i så fald ikke at bede om et interiør-handle.

> **Endnu ikke verificeret:** den præcise interne regel, der afgør, hvornår spillet instantierer et interiør ud fra en placering (afstand, streamingprioritet). Ikke dokumenteret i vores kilder; observeret adfærd står på side 2.

## Buildkrav: `minBuild`, Legacy og Enhanced

Hver DLC tilføjer interiører. En FiveM-server vælger den spilbuild, clients kører med, via `sv_enforceGameBuild`, og "every build includes all content and changes from the builds before" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Et interiør, der introduceres af en pakke, kræver altså **mindst** den pakkes build:

| `sv_enforceGameBuild` | Pakke | Markedsføringsnavn |
|---|---|---|
| 1 | base | Grundspil uden DLC |
| 1604 | mpchristmas2018 | Arena War (og alle pakker før) |
| 2060 | mpsum | Summer Special (inklusive casino og casino-heist-indhold) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (intet navn i FiveM's tabel) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Kilde: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` opfører også 3323 og 3788 blandt mulige FiveM-værdier ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), men de er ikke valgmuligheder for `sv_enforceGameBuild` i den tabel. Værdien 3717, set i nogle datadumps og i en kommentar i en loaders manifest, er ikke en servermulighed (DisDev IPL-designnoter, §3).

Sådan læser du builden i et script:

| Side | Kald | Resultat |
|---|---|---|
| Client | `GetGameBuildNumber()` | Den build, der kører. Sammenlign med `>=`: der findes interne builds højere end de offentlige (DisDev IPL-undersøgelsesnoter, §3). |
| Server | `GetGameBuildNumber()` | Altid `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Læs i stedet convar'en: `GetConvarInt('sv_enforceGameBuild', 0)`, hvor `0` eller ikke sat betyder FiveM's standardbuild (1604 i DisDev IPL's `shared/build.lua`). |

`GetConvarInt` er dokumenteret i [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy kontra Enhanced

FiveM til GTA V Enhanced understøtter kun den nyeste build (The Kortz Center Heist i skrivende stund); den build indlæses som standard, og `sv_enforceGameBuild 1` indlæser grundspillet uden DLC. Ældre builds i tabellen gælder kun Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

For interiører betyder det: på Enhanced er alle interiører fra den nyeste build tilgængelige, og en resource kan levere streamede filer kun til Enhanced i en mappe `stream_enhanced`, som erstatter `stream` hos Enhanced-clients (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**Der er ingen officiel native, der spørger "er denne client Enhanced?" i vores kilder.** DisDev IPL registrerer det på clienten ved at spørge, om en model, der kun findes i Enhanced-pakken, findes i spildataene:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` er dokumenteret i [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). Serveren kan ikke se clientens spilfiler, så den antager Legacy og lader hver client springe over, hvad den ikke kan vise.

> **Endnu ikke verificeret:** bekræft med en rigtig Enhanced-client, at `s95` stadig er den bedste probe på den nyeste build; DisDev IPL har endnu ikke rapporteret et interiør kun til Enhanced (DisDev IPL-undersøgelsesnoter, §4).

## Almindelige fejl

- **At behandle "interiør" og "IPL" som det samme.** En IPL kan kun være en facade eller en rettelse; et interiør kan findes uden IPL.
- **At hardcode et interiør-id** kopieret fra en koordinatliste eller et andet script. Slå det op ud fra koordinater under kørsel.
- **At bede om et DLC-interiør på en build, der ikke har det.** Tjek builden først. `GetInteriorAtCoords` returnerer `0`, når der ikke er et interiør på koordinaterne ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); test altid for `0`, før du bruger handle'et.
- **At kalde `GetGameBuildNumber()` på serveren** og konkludere "build 0".
- **At sammenligne builden med `==`.** Brug `>=`.
- **At antage, at en brugerdefineret MLO og spillets interiør kan dele plads.** Det kan de ikke; se side 5.

## Kilder

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- DisDev IPL-kilde (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) og DisDev IPL-designnoter
