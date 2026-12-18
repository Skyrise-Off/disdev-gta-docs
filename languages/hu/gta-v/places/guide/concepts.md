---
title: "Fogalmak"
parent: "Fejlesztői útmutató"
grand_parent: "Helyszínek"
nav_order: 1
permalink: "/hu/gta-v/places/guide/concepts.html"
description: "Hat szóval találkozol minden IPL- vagy interior-témában: IPL, interior, entity set, MLO, ytyp és archetype. Ezek összekeverése az első oka annak, hogy „az…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Fogalmak

Hat szóval találkozol minden IPL- vagy interior-témában: IPL, interior, entity set, MLO, ytyp és archetype. Ezek összekeverése az első oka annak, hogy „az én szerveremen működik, a tiedén nem”. Ez az oldal minden szónak egy pontos jelentést ad, megmutatja, hogyan kapcsolódnak, és a játékbuildekre vonatkozó szabályokkal zárul, amelyek eldöntik, hogy egy interior egyáltalán létezik-e.

> Csak ellenőrzött tények. Minden, amit nem tudtunk megerősíteni a játékadatokban, a FiveM-dokumentációban vagy futó kódban, **még nem ellenőrzött** jelzést kapott.

## A szókincs

| Szó | Mi ez | Hogyan érinted Luából |
|---|---|---|
| **IPL** | Egy elnevezett térképfájl, amelyet a játék betölt (streamel). Betöltése térképi tartalmat ad hozzá (vagy az „eltávolító” IPL-eknél elvesz): interior-elhelyezést, homlokzatot, propokat, LOD-javítást. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (kliens) |
| **Interior** | Futásidejű objektum, amelyet a játék egy térképi interior-definícióból épít fel. Egy egész **interior id** (handle) hivatkozik rá. A `0` azt jelenti: „nincs / kint”. | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (kliens) |
| **Szoba** | Egy interior része (nappali, fürdőszoba). A roomoknak indexük és névhashük van egy interioron belül. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Egy interiorhoz tartozó propok, falak vagy bútorok elnevezett csoportja, amelyet futásidőben be- vagy ki lehet kapcsolni (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | „Map LOcation” interior: egy olyan interior fájlformátuma, amelynek roomjai, portáljai és saját ütközése van. A Rockstar interiorjai MLO-k; a térképkészítőktől vásároltak is azok. | Nem hívod; streameled (a resource `stream/` mappája) |
| **ytyp / archetype** | Egy `.ytyp` fájl **archetype-okat** deklarál: azokat a definíciókat (név, modell, flagek), amelyekből a játék térképi objektumokat épít, az MLO-t is beleértve. Egy térképi elhelyezés (`.ymap` vagy IPL) ezután név szerint hivatkozik egy archetype-ra. | A `GetInteriorLocationAndNamehash` egy interior archetype-névhashét adja vissza |

A FiveM asset-kézikönyve ugyanezt a ytyp–archetype kapcsolatot írja le a térképkészítő oldaláról: a ytyp-et az eszközben hozzák létre, archetype-okat adnak hozzá, az elhelyezett entitások pedig név szerint választanak egy archetype-ot ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Hogyan kapcsolódnak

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

A fenti „IPL neve + archetype neve” párosítás a DisDev IPL katalógus `biker.clubhouse.1` bejegyzéséből származik (`mpbiker.json`: `ipls.base` és `archetype`), amelyet a játékkal vetettünk össze. Az IPL-lista adatai az egyes elhelyezési IPL-ek MLO-nevét is tartalmazzák (DisDev IPL tervezési jegyzetek, §1, D1 forrás).

## Interior id és room

Az **interior id** az egész interiort azonosítja. A **room** csak egy interiorhoz viszonyítva létezik:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(A [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) és a `GetInteriorRoomName.md` példájából átdolgozva.)

A roomok a room-szintű hatásoknál számítanak, például egy timecycle modifiernél: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)`, majd `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Soha ne kódolj be fixen egy interior id-t.** A DisDev IPL kutatás a legtöbbet használt loader kódját olvasta, és literálként beírt id-kat talált (`interiorId = 246273`). Az id-k a buildtől és a betöltési sorrendtől függenek, a loader hibakövetőjében pedig vannak jelentések az új játékbuildek utáni elromlott interiorokról (a projekt 183. és 186. issue-ja). A valószínű ok ezek a literálok (DisDev IPL tervezési jegyzetek, §2.6 1. pont és §2.7; „valószínű”, nem bizonyított). Az id-t futásidőben kérd le a `GetInteriorAtCoords(x, y, z)` hívással és egy olyan koordinátával, amely az interioron belül van (lásd a 3. oldalt).

## Miért léteznek interiorok IPL nélkül is

Nem minden interiort kapcsol be egy IPL. Két eset ellenőrzött:

1. **Az alaptérkép részét képező interiorok.** A három főszereplő otthona, az elsőé garázsa és mások esetében nincs kérhető IPL. A DisDev katalógusban ezek üres IPL-listájú bejegyzések (`"ipls": { "base": [], "byStyle": {} }`), és csak egy archetype-juk (`v_michael`, `v_franklinshouse`, `v_trevors`...) van a `data/basegame.json`-ban. Amint a világ betöltődik, léteznek; a bennük lévő entity setek továbbra is kapcsolhatók.
2. **Egyedi MLO-resource által hozzáadott interiorok.** Egy térkép-resource, amely `.ytyp`-et és `.ymap`-et streamel, IPL nélkül hozza létre az interiorját (nincs benne a játék IPL-listájában). Az 5. oldalon olvashatod, mi történik, ha egy ilyen MLO ott áll, ahol egy játékbeli interior lenne.

Fordítva, egy katalógusbejegyzésnek lehet **egyetlen entity setje sem**, és csak IPL-ekből áll (homlokzat, felirat, térképjavítás). A DisDev kód ezt úgy kezeli, hogy ilyenkor nem kér interior handle-t.

> **Még nem ellenőrzött:** a pontos belső szabály, amely eldönti, mikor példányosít a játék egy interiort egy elhelyezésből (távolság, streaming prioritás). Forrásaink nem dokumentálják; a megfigyelt viselkedés a 2. oldalon van.

## Build-követelmények: `minBuild`, Legacy és Enhanced

Minden DLC interiorokat ad hozzá. A FiveM szerver az `sv_enforceGameBuild`-del választja ki, melyik buildet futtatják a kliensek, és „minden build tartalmazza az előtte lévő buildek összes tartalmát és változását” ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Egy csomag által bevezetett interiorhoz tehát **legalább** az adott csomag builde kell:

| `sv_enforceGameBuild` | Csomag | Marketingnév |
|---|---|---|
| 1 | base | Alapjáték DLC nélkül |
| 1604 | mpchristmas2018 | Arena War (és minden előtte lévő csomag) |
| 2060 | mpsum | Summer Special (a kaszinó és a kaszinórablás tartalmával együtt) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (nincs név a FiveM táblázatában) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Forrás: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). A `GetGameBuildNumber` a 3323-at és a 3788-at is felsorolja a lehetséges FiveM-értékek között ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), de ezek nem `sv_enforceGameBuild` választások abban a táblázatban. A 3717-es érték, amely néhány adatexportban és egy loader manifest-megjegyzésében látható, nem szerveropció (DisDev IPL tervezési jegyzetek, §3).

Hogyan olvasd ki a buildet egy scriptben:

| Oldal | Hívás | Eredmény |
|---|---|---|
| Kliens | `GetGameBuildNumber()` | A futó build. Hasonlíts `>=`-lal: léteznek a nyilvánosaknál magasabb belső buildek (DisDev IPL kutatási jegyzetek, §3). |
| Szerver | `GetGameBuildNumber()` | Mindig `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Helyette olvasd ki a convart: `GetConvarInt('sv_enforceGameBuild', 0)`, ahol a `0` vagy a beállítatlan a FiveM alapértelmezett buildjét jelenti (1604 a DisDev IPL `shared/build.lua` fájljában). |

A `GetConvarInt` dokumentációja: [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy és Enhanced

A FiveM for GTA V Enhanced csak a legújabb buildet támogatja (az írás idején a The Kortz Center Heist); ez töltődik be alapértelmezés szerint, az `sv_enforceGameBuild 1` pedig az alapjátékot tölti be DLC nélkül. A táblázat régebbi buildjei csak a Legacy-re vonatkoznak ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), „Gamebuilds”; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Az interiorokra ez azt jelenti: az Enhanced-en a legújabb build minden interiorja elérhető, és egy resource tartalmazhat csak Enhanced-hez való streamelt fájlokat egy `stream_enhanced` mappában, amely az Enhanced klienseken a `stream` helyére lép (`legacy-vs-enhanced.md`, „stream_enhanced Folder”).

**Forrásainkban nincs hivatalos „ez a kliens Enhanced?” native.** A DisDev IPL a kliensen úgy ismeri fel, hogy megkérdezi, szerepel-e a játékadatokban egy csak az Enhanced csomagban létező modell:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

Az `IsModelInCdimage` dokumentációja: [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). A szerver nem látja a kliens játékfájljait, ezért Legacy-t feltételez, és hagyja, hogy minden kliens kihagyja azt, amit nem tud megjeleníteni.

> **Még nem ellenőrzött:** valódi Enhanced klienssel meg kell erősíteni, hogy az `s95` a legújabb buildnél is a legjobb próba; a DisDev IPL még nem jelentett csak Enhanced-es interiort (DisDev IPL kutatási jegyzetek, §4).

## Gyakori hibák

- **Az „interior” és az „IPL” azonos dolognak tekintése.** Egy IPL lehet csak homlokzat vagy javítás; egy interior létezhet IPL nélkül.
- **Interior id fixen bekódolása**, amelyet egy koordinátalistából vagy másik scriptből másoltál. Futásidőben kérd le koordinátákból.
- **Olyan DLC-interior kérése egy buildre, amelyen nincs meg.** Előbb ellenőrizd a buildet. A `GetInteriorAtCoords` `0`-t ad vissza, ha a koordinátákon nincs interior ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); a handle használata előtt mindig vizsgáld a `0`-t.
- **A `GetGameBuildNumber()` hívása a szerveren**, és a „0-s build” következtetés levonása.
- **A build összehasonlítása `==`-vel.** Használj `>=`-t.
- **Annak feltételezése, hogy egy egyedi MLO és a játék interiorja megoszthat egy helyet.** Nem oszthat; lásd az 5. oldalt.

## Források

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- DisDev IPL forrás (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) és a DisDev IPL tervezési jegyzetek
