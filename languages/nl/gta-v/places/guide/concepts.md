---
title: "Concepten"
parent: "Ontwikkelaarsgids"
grand_parent: "Locaties"
nav_order: 1
permalink: "/nl/gta-v/places/guide/concepts.html"
description: "In elke discussie over IPL's of interieurs kom je zes woorden tegen: IPL, interieur, entity set, MLO, ytyp en archetype. Ze door elkaar halen is de eerste…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Concepten

In elke discussie over IPL's of interieurs kom je zes woorden tegen: IPL, interieur, entity set, MLO, ytyp en archetype. Ze door elkaar halen is de eerste oorzaak van "het werkt op mijn server maar niet op die van jou". Deze pagina geeft elk woord één precieze betekenis, laat zien hoe ze samenhangen en eindigt met de regels over de gamebuild die bepalen of een interieur uberhaupt bestaat.

> Alleen geverifieerde feiten. Alles wat we niet konden bevestigen in de gamedata, de FiveM-documentatie of draaiende code is gemarkeerd met **nog niet geverifieerd**.

## De woordenlijst

| Woord | Wat het is | Hoe je er in Lua bij komt |
|---|---|---|
| **IPL** | Een benoemd kaartbestand dat de game inlaadt. Het laden voegt kaartinhoud toe (of, bij "remove"-IPL's, haalt die weg): de plaatsing van een interieur, een gevel, props, een LOD-fix. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (client) |
| **Interieur** | Een runtime-object dat de game bouwt uit de definitie van een kaartinterieur. Je verwijst ernaar met een geheel getal, het **interieur-id** (een handle). `0` betekent "geen / buiten". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (client) |
| **Kamer** | Een onderverdeling van een interieur (woonkamer, badkamer). Kamers hebben binnen één interieur een index en een naamhash. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Een benoemde groep props, muren of meubels die bij één interieur hoort en tijdens runtime aan of uit kan worden gezet (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | "Map LOcation"-interieur: het bestandsformaat van een interieur met kamers, portalen en eigen collision. De interieurs van Rockstar zijn MLO's; de interieurs die je bij kaartmakers koopt ook. | Je roept het niet aan; je streamt het (map `stream/` van de resource) |
| **ytyp / archetype** | Een `.ytyp`-bestand declareert **archetypes**: de definities (naam, model, vlaggen) waarmee de game kaartobjecten bouwt, een MLO inbegrepen. Een kaartplaatsing (`.ymap`, of een IPL) verwijst dan op naam naar een archetype. | `GetInteriorLocationAndNamehash` geeft de naamhash van het archetype van een interieur |

De FiveM-assethandleiding beschrijft dezelfde relatie tussen ytyp en archetype vanuit het oogpunt van de kaartmaker: een ytyp wordt in de tool gemaakt, er worden archetypes aan toegevoegd en geplaatste entiteiten kiezen op naam een archetype ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Hoe ze samenhangen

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

De combinatie "IPL-naam + archetypenaam" hierboven komt uit de vermelding `biker.clubhouse.1` van de DisDev IPL-catalogus (`mpbiker.json`: `ipls.base` en `archetype`), die tegen de game is gecontroleerd. De IPL-lijstgegevens bevatten ook de MLO-naam van elke plaatsings-IPL (ontwerpnotities van DisDev IPL, §1, bron D1).

## Interieur-id versus kamer

Het **interieur-id** identificeert het hele interieur. Een **kamer** bestaat alleen ten opzichte van een interieur:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Aangepast uit het voorbeeld bij [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) en `GetInteriorRoomName.md`.)

Kamers zijn van belang voor effecten op kamerniveau, zoals een timecyclemodifier: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` en dan `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Hardcode nooit een interieur-id.** Het onderzoek van DisDev IPL las de code van de meestgebruikte loader en vond id's die als letterlijke waarden zijn opgeschreven (`interiorId = 246273`). De id's hangen af van de build en van de laadvolgorde, en in de issuetracker van de loader staan meldingen over kapotte interieurs na nieuwe gamebuilds (issues 183 en 186 van dat project). De waarschijnlijke oorzaak zijn die letterlijke waarden (ontwerpnotities van DisDev IPL, §2.6 punt 1 en §2.7; "waarschijnlijk", niet bewezen). Zoek het id tijdens runtime op met `GetInteriorAtCoords(x, y, z)` en een coördinaat die binnen het interieur ligt (zie pagina 3).

## Waarom sommige interieurs zonder IPL bestaan

Niet elk interieur wordt door een IPL ingeschakeld. Twee gevallen zijn geverifieerd:

1. **Interieurs die deel uitmaken van de basiskaart.** De huizen van de drie hoofdpersonen, de garage van de eerste en andere hebben geen IPL om aan te vragen. In de DisDev-catalogus zijn het vermeldingen met een lege IPL-lijst (`"ipls": { "base": [], "byStyle": {} }`) en alleen een archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) in `data/basegame.json`. Ze bestaan zodra de wereld wordt gestreamd; de entity sets erin kunnen nog steeds worden gewisseld.
2. **Interieurs die door een eigen MLO-resource zijn toegevoegd.** Een kaartresource die een `.ytyp` en `.ymap` streamt, maakt zijn interieur zonder IPL (het staat niet in de IPL-lijst van de game). Zie pagina 5 voor wat er gebeurt als zo'n MLO staat waar een gameinterieur zou staan.

Omgekeerd kan een catalogusvermelding **helemaal geen entity set** hebben en alleen uit IPL's bestaan (een gevel, een bord, een kaartfix). De DisDev-code lost dat op door in dat geval geen interieurhandle op te vragen.

> **Nog niet geverifieerd:** de exacte interne regel die bepaalt wanneer de game een interieur uit een plaatsing aanmaakt (afstand, streamingprioriteit). Niet gedocumenteerd in onze bronnen; het waargenomen gedrag staat op pagina 2.

## Buildvereisten: `minBuild`, Legacy en Enhanced

Elke DLC voegt interieurs toe. Een FiveM-server kiest met `sv_enforceGameBuild` de gamebuild waarmee de clients draaien, en "elke build bevat alle inhoud en wijzigingen van de eerdere builds" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Een interieur dat door een pack wordt geïntroduceerd vraagt dus **minstens** de build van dat pack:

| `sv_enforceGameBuild` | Pack | Commerciële naam |
|---|---|---|
| 1 | base | Basisgame zonder DLC |
| 1604 | mpchristmas2018 | Arena War (en elk eerder pack) |
| 2060 | mpsum | Summer Special (casino en casino-heistinhoud inbegrepen) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (geen naam in de FiveM-tabel) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Bron: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` noemt ook 3323 en 3788 onder de mogelijke FiveM-waarden ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), maar het zijn in die tabel geen keuzes voor `sv_enforceGameBuild`. De waarde 3717, te zien in sommige datadumps en in een manifestcommentaar van een loader, is geen serveroptie (ontwerpnotities van DisDev IPL, §3).

De build uitlezen in een script:

| Kant | Aanroep | Resultaat |
|---|---|---|
| Client | `GetGameBuildNumber()` | De build waarop de game draait. Vergelijk met `>=`: er bestaan interne builds die hoger zijn dan de openbare (onderzoeksnotities van DisDev IPL, §3). |
| Server | `GetGameBuildNumber()` | Altijd `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Lees in plaats daarvan de convar: `GetConvarInt('sv_enforceGameBuild', 0)`, waarbij `0` of niet ingesteld de standaardbuild van FiveM betekent (1604 in `shared/build.lua` van DisDev IPL). |

`GetConvarInt` is gedocumenteerd in [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy versus Enhanced

FiveM voor GTA V Enhanced ondersteunt alleen de nieuwste build (op het moment van schrijven The Kortz Center Heist); die build wordt standaard geladen en `sv_enforceGameBuild 1` laadt de basisgame zonder DLC. De oudere builds in de tabel gelden alleen voor Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Voor interieurs betekent dit: op Enhanced is elk interieur van de nieuwste build beschikbaar en een resource kan bestanden voor alleen Enhanced meeleveren in een map `stream_enhanced` die op Enhanced-clients `stream` vervangt (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**In onze bronnen bestaat geen officiële native "is deze client Enhanced?".** DisDev IPL detecteert het op de client door te vragen of een model dat alleen in het Enhanced-pack bestaat in de gamedata staat:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` is gedocumenteerd in [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). De server kan de gamebestanden van de client niet zien, dus hij gaat uit van Legacy en laat elke client overslaan wat hij niet kan tonen.

> **Nog niet geverifieerd:** bevestig met een echte Enhanced-client dat `s95` op de nieuwste build nog steeds de beste test is; DisDev IPL heeft nog geen interieur dat alleen op Enhanced bestaat gemeld (onderzoeksnotities van DisDev IPL, §4).

## Veelgemaakte fouten

- **"Interieur" en "IPL" als hetzelfde behandelen.** Een IPL kan alleen een gevel of een fix zijn; een interieur kan bestaan zonder IPL.
- **Een interieur-id hardcoden** dat uit een coördinatenlijst of een ander script is gekopieerd. Zoek het tijdens runtime op uit coördinaten.
- **Een DLC-interieur opvragen op een build die het niet heeft.** Controleer eerst de build. `GetInteriorAtCoords` geeft `0` als er op de coördinaten geen interieur is ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); test altijd op `0` voordat je de handle gebruikt.
- **`GetGameBuildNumber()` op de server aanroepen** en concluderen "build 0".
- **De build vergelijken met `==`.** Gebruik `>=`.
- **Ervan uitgaan dat een eigen MLO en het gameinterieur een plek kunnen delen.** Dat kan niet; zie pagina 5.

## Bronnen

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Bron van DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) en ontwerpnotities van DisDev IPL
