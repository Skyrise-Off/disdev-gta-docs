---
title: "Hibaelhárítás"
parent: "Fejlesztői útmutató"
grand_parent: "Helyszínek"
nav_order: 5
permalink: "/hu/gta-v/places/guide/troubleshooting.html"
description: "Amikor egy interior fekete, üres, hiányzik a padlója, villog vagy „összekeveredett”, az ok szinte mindig egy rövid listából való. Ez az oldal először a…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Hibaelhárítás

Amikor egy interior fekete, üres, hiányzik a padlója, villog vagy „összekeveredett”, az ok szinte mindig egy rövid listából való. Ez az oldal először a tünettáblázatot adja, majd az ellenőrzéseket abban a sorrendben, amely a leggyorsabban megtalálja az okot.

> Tényként csak azokat az okokat közöljük, amelyeket a játékadatokban, a FiveM-dokumentációban vagy futó kódban ellenőriztünk. A valószínű, de meg nem erősített okoknál **valószínű** áll. A hiányokat **még nem ellenőrzött** jelzi.

## Tünettáblázat

| Tünet | Ellenőrzött vagy valószínű ok | Ellenőrzés | Javítás |
|---|---|---|---|
| Az interior **fekete vagy üres**, nincs prop | A játékbuild túl régi ahhoz a csomaghoz | A kliens `GetGameBuildNumber()` értéke a csomagtáblázat ellen (1. oldal) | Emeld az `sv_enforceGameBuild` értékét legalább a csomag buildjére, vagy rejtsd el az interiort régebbi buildeken |
| Ugyanaz | Az IPL-t sosem kérték, vagy egy másik script eltávolította | `IsIplActive(name)` az F8 konzolban | Kérd; derítsd ki, ki távolítja el (lásd „két IPL-resource”) |
| Ugyanaz | Az interior még streamelődik | Az `IsInteriorReady(interior)` értéke `false` | Várj és próbáld újra. A DisDev IPL 250 ms-onként újrapróbálja, legfeljebb 20 másodpercig, amíg a játékos közel van |
| Ugyanaz | Rossz koordinátán kerested az interiort | A `GetInteriorAtCoords` `0`-t ad | Használj egy szoba közepén lévő pontot |
| Ugyanaz, csak egy **játékfrissítés** után | Egy fixen bekódolt interior id már nem egyezik | Keress számszerű id-kat a kódodban | Futásidőben kérd le az id-t (egy másik loader azonos jelentéseinek valószínű oka, DisDev IPL kutatási jegyzetek, §2.6 1. pont; valószínű, nem bizonyított) |
| Propok vagy bútorok **hiányoznak**, a falak üresek | Az entity setek nincsenek alkalmazva, vagy az interior készen állása előtt alkalmaztad őket | `IsInteriorEntitySetActive(interior, set)` | Alkalmazd az `IsInteriorReady` után, majd egyszer `RefreshInterior` |
| **Két stílus egymáson** | Egy kizárólagos csoport félig bekapcsolva maradt | Listázd a csoport aktív setjeit | Kapcsold ki a többit (3. oldal) |
| **Rossz szín** vagy nincs árnyalat | A set nem volt aktív színezéskor, rossz típust adtál át, vagy az index tartományon kívül van | A set neve string; az index az interior tartományán belül van | Aktiváld, majd `SetInteriorEntitySetColor`, majd frissítsd |
| **Lyuk a térképen**, hiányzó padló, félig meglévő épületek | Az alaptérkép javító IPL-jei nincsenek betöltve, vagy egy „remove” IPL-t a cseréje nélkül alkalmaztál | Hasonlítsd össze egy ismert loader alap javítólistájával (`gtav/base.lua`, amelynek manifest-megjegyzése: „Base IPLs to fix holes”) | Töltsd be a csomag javító és LOD IPL-jeit; a remove-ot és a cserét tartsd együtt (2. oldal) |
| **Dupla épület**, duplikált propok, a régi homlokzat átlátszik az újon | Az eredeti állapot IPL-jei még be vannak töltve | `IsIplActive` a régi állapot minden IPL-jére | Távolítsd el a régi állapot IPL-jeit (2. oldal, „Eltávolító IPL-ek”) |
| Hibás LOD-ok egy villa közelében | A villa „generic” IPL-je még be van töltve, amikor közel vagy | Távolság a villától | Távolítsd el kb. 200 m-en belül, azon túl kérd vissza (2. oldal) |
| A **homlokzat villog** vagy eltakarja az interiort (The Contract irodák) | Egy homlokzati modell takarja az interiort, és culling kell | Bent vagy, és a homlokzat még rajzolódik | `EnableExteriorCullModelThisFrame(model)` és `DisableOcclusionThisFrame()` minden frame-ben, csak bent (lásd alább) |
| Villogás stílusváltás után | **Valószínű:** a `RefreshInterior` sokszor lett hívva, vagy egy régi állapot még be van töltve | Számold meg a `RefreshInterior` hívásaidat | Kötegenként egy frissítés; előbb távolítsd el a régi IPL-t |
| **Hiányzó textúrák**, fehér vagy textúra nélküli propok | **Még nem ellenőrzött:** nincs elég ellenőrzött bizonyíték egyetlen ok megnevezéséhez. Egy loader hibakövetőjében az új buildek utáni LOD-okról és textúrákról vannak jelentések (a projekt 123., 185., 187., 189., 192. issue-ja, DisDev IPL kutatási jegyzetek, §2.7) | Megvan a csomag `*_lod` / `*_legacy_fixes` IPL-je? **Valószínű** | Töltsd be a csomag LOD és javító IPL-jeit; teszteld a pontos buildön |
| A felirat vagy névképernyő **üres** | A render target nincs regisztrálva/összekötve, a film nincs betöltve, vagy a rajzolás az interioron kívül történik | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Kövesd az 5. receptet a 4. oldalon |
| Az archetype **DIFFERENT** a DisDev IPL debug panelen | Egy egyedi MLO ugyanazon a helyen streamelődik (lásd alább) | Panelsor: `archetype <name> - DIFFERENT (custom MLO?)` | Az egyik birtokolja a helyet; a DisDev IPL érintetlenül hagyja az interiort |
| **Két IPL-resource** fut | Mindkettő ugyanazokat az interioreket tölti be és stílusozza, és visszacsinálják egymás munkáját | Szerverkonzol, resource-lista | Állíts le egy kivételével mindet (lásd alább) |
| Legacy-n működik, **Enhanced**-en semmi | A tartalom nincs az Enhanced buildben, vagy egy fájl a `stream`-ben van | Ismerd fel a platformot (1. oldal) | A csak Enhanced-hez való fájlokat a `stream_enhanced`-be tedd ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Az archetype „DIFFERENT”: egy egyedi MLO ül egy játékbeli interioron

Egy térképcsomag pontosan oda streamelheti a saját interiorját, ahol egy játékbeli interior van. Ekkor a `GetInteriorAtCoords` **az ő** handle-jüket adja vissza, és a játék entity seteinek alkalmazása rá semmi hasznosat nem tesz (vagy eltöri).

A DisDev IPL a talált interior archetype-ját összeveti a várttal:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Ha az ellenőrzés sikertelen, a resource **érintetlenül hagyja azt az interiort**, és visszaadja, amit ott betöltött (`client/apply.lua`: `isOurs`, `markConflict`). Ha egy bejegyzés archetype-ja ismeretlen, az ellenőrzés kimarad, így sosincs téves riasztás.

Hogyan látható: a DisDev IPL debug panelje (alapból kikapcsolva; `setr disdev_ipl_debug true` a `server.cfg`-ben, majd az `/ipldebug` parancs, amelyhez az ACE `command.ipldebug` kell) kiírja az id-t, az archetype-ot, a hasht, az aktív seteket és a buildet, és hozzáfűzi a `DIFFERENT (custom MLO?)` szöveget, ha az archetype nem a várt.

Ugyanezt a saját scriptedben úgy teheted, hogy egyszer lejegyzed a játékbeli interior archetype-hashét (írasd ki a `GetInteriorLocationAndNamehash` értékét benne egy módosítatlan szerveren), és futásidőben összehasonlítod. A DisDev IPL-ben egy interiort id szerint a `Config.Disabled`-del is kihagyhatsz.

Tipikus helyzetek, ahol ez előfordul: egy rendőrőrs-, autókereskedés- vagy kórház-MLO, amely az alapjáték megfelelőjét váltja fel. Egy loader hibakövetőjében sok ilyen jelentés van (DisDev IPL kutatási jegyzetek, §2.7, „Conflits avec des MLO”).

## Két IPL-resource egyszerre

Két resource, amely ugyanazokra az interiorokra kér és távolít el IPL-eket, és entity seteket kapcsol, visszacsinálja egymás munkáját, az indulási időzítéstől függő sorrendben: az eredmények újraindításonként változnak.

- A DisDev IPL induláskor és bármely resource indulásakor ellenőrzi ezeket a pontos resource-neveket: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, és figyelmeztetést ír ki: `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). **Nem** állítja le őket, és az átnevezett mappát nem ismeri fel. Csak a `bob74_ipl` nevet ellenőriztük resource-ként; a többi név közösségi listákból származik, és még újraellenőrzést igényel (DisDev IPL kutatási jegyzetek, §2.8).
- **Tedd ezt:** pontosan egy IPL-loadert futtass. Távolítsd el a másikat a `server.cfg`-ből (`ensure`), és indítsd újra.
- Egy olyan resource, amely a másik loadertől **függ** (a lista egyikét a `bob74_ipl` kiterjesztéseként írják le), nem állítható le egyszerűen; előbb olvasd el a saját jegyzeteit.
- Nem IPL-loader, de kapcsolódik: bármely script, amely a `RemoveIpl`-t olyan nevekre hívja, amelyeket te is kérsz.

A `GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) megmondja, fut-e egy másik resource (`started`, `starting`).

## Túl régi build

Régebbi buildű kliensen egy újabb csomag interiorja egyáltalán nem biztos, hogy létezik. A DisDev IPL összeveti az interior `minBuild` értékét a builddel (kliens: `GetGameBuildNumber()`, szerver: `sv_enforceGameBuild`), és:

- nem csinál semmit az adott interiorral (nincs félig betöltött állapot, nincs Lua-hiba);
- egyszer jelent a szerverkonzolon: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- nem elérhetőként listázza `needs_build` indokkal (a `ListInteriors` és a `GetInterior` visszaadja).

Javítás: állítsd be az `sv_enforceGameBuild <build>` értéket a `server.cfg`-ben (csak indításkor, „can not be changed at runtime”, [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)), és indítsd újra.

## Homlokzat-culling (The Contract irodák és hasonlók)

Ha egy homlokzati modell eltakar egy interiort, szólj a renderernek minden frame-ben, amíg a játékos bent van:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Ezt egy olyan szálban futtasd, amely **csak akkor létezik, amíg a játékos bent van** az adott interiorban (4. oldal, 3. recept). A DisDev IPL ehhez katalógusbejegyzésenként egy `exteriorCull:<model>` címkét használ. Egy másik loader ugyanezt a ciklust `Wait(0)`-val futtatja, amíg a játékos a helyen van, és éppen ezt kell kerülni.

> **Még nem ellenőrzött:** az irodánkénti homlokzati modellnevek a DisDev IPL `data/mpsecurity.json` fájljában vannak; ide nem soroltuk fel őket, mert csak arra a DLC-re érvényesek.

## Gyors diagnosztikai sorrend

1. Elég magas a build? (kliens `GetGameBuildNumber()`)
2. Aktív az IPL? (`IsIplActive`)
3. Kapsz interiort? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. A megfelelő interior az? (`GetInteriorLocationAndNamehash`, hasonlítsd össze a hasht)
5. Be vannak kapcsolva a setek? (`IsInteriorEntitySetActive`)
6. Egy másik resource módosítja? (resource-lista; csak egy loader)

## Gyakori hibák

- **A setek debuggolása, mielőtt ellenőriznéd, hogy az interior a megfelelő-e.**
- **Annak feltételezése, hogy a probléma minden kliensen ugyanaz.** A Legacy és az Enhanced kliensek, valamint a különböző buildű kliensek eltérhetnek.
- **Egy ütközés „javítása” mindennek kétszeri betöltésével.** Inkább állítsd le a két resource egyikét.
- **A hiba elnémítása a build ellenőrzése helyett.** Egy hiányzó csomag konfigurációs tény, nem script-hiba.
- **A debug eszköz bekapcsolva hagyása** éles környezetben; a DisDev IPL-é alapból ki van kapcsolva, és kikapcsolva nem kerül semmibe.

## Források

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- DisDev IPL forrás: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- DisDev IPL tervezési jegyzetek (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, csak olvasva): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
