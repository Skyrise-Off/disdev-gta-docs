---
title: "A DisDev IPL használata"
parent: "Fejlesztői útmutató"
grand_parent: "Helyszínek"
nav_order: 7
permalink: "/hu/gta-v/places/guide/using-disdev-ipl.html"
description: "A DisDev IPL önálló resource (nincs framework, nincs függőség), amely egy katalógusból tölti be a GTA V és GTA Online interioreket és térképállapotokat,…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# A DisDev IPL használata

A DisDev IPL önálló resource (nincs framework, nincs függőség), amely egy katalógusból tölti be a GTA V és GTA Online interioreket és térképállapotokat, szinkronizálja a stílusválasztásokat a szerverről, és néhány exportot kínál. Ha nem akarod magad megírni a 2–6. oldalon leírt betöltést, sorrendezést, ütközésfelismerést és szinkront, megkérheted, hogy végezze el helyetted. MIT licencű.

Ez az oldal gyors referencia. A teljes interiorlista, valamint az egyes interiorok stílusai és koordinátái a DisDev IPL tárolójának dokumentációjában vannak.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Nem szállít játékfájlt: minden IPL-t, interiort és entity set-et név szerint tölt be a játékos saját játékából. Nem áll kapcsolatban a Rockstar Games-szel vagy a Take-Two Interactive-val, és nem támogatják.

## Telepítés

1. Tedd a `disdev-ipl` mappát a `resources` mappába.
2. Add hozzá az `ensure disdev-ipl` sort a `server.cfg`-hez, **minden más IPL-loader leállítása után** (5. oldal).
3. Indítsd el a szervert. A konzol egy sort ír ki, például: `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Más nem szükséges. Az opcionális `config.lua` tartalmazza a betöltendő csoportokat (`world`, `online`, `northyankton`, `cayoperico`), az interiorokonkénti választásokat, a soha nem érintett interiorok listáját, a tartósítást és a feliratokat. Egy szerverkonzol-parancs, az `ipl`, mindenkinek megváltoztatja a stílusokat, és újraindítás után is megtartja őket (ACE `command.ipl`).

## Interior id-k

Az interiorokra a katalógus egy string id-jével hivatkozunk, például `executive.office.arcadius` vagy `biker.clubhouse.1`. Kódból így listázhatod őket:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Szerver exportok

| Export | Visszaad |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, vagy `false, reason, detail` |
| `GetStyle(id)` | a tényleges választások, vagy `nil, reason` |
| `ResetStyle(id)` | `true`, vagy `false, reason` |
| `SetEnabled(id, state)` | `true`, vagy `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, vagy `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, vagy `false, reason, detail` (a nil `choices` törli a nézetet) |
| `ListInteriors(filter?)` | `{ id, name, family, dlc, minBuild, available, reason?, enabled }` lista |
| `GetInterior(id)` | a katalógusbejegyzés plusz az aktuális állapot, vagy `nil, reason` |

A `choices` a `style`, `tint`, `tints`, `variants`, `options` és `sign` mezőket fogadja el (minden más mezőt elutasít). Az `options` egy `{ name = boolean }` tábla, az interior katalógusbejegyzésének opciónevei szerint (az Arcadius irodánál: `chairs`, `booze`, `cash_01`-től `cash_24`-ig, `swag_art`...). A `sign` egyszerű szöveg azoknál az interioroknál, amelyeknek van felirata. Az `opts.persist = false` kihagyja a változást a mentett állapotból.

Hiba esetén visszaadott indokok: `unknown_interior`, `invalid_choice`, `needs_build` (a detail a szükséges build), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Tudnivalók a viselkedésről:

- Minden hívás validálva van; az érvénytelen nem változtat semmit.
- A resource készen állása előtt tett hívás sorba kerül, és `true, 'queued'` értéket ad vissza (a sor korlátozott).
- A helyi `disdev-ipl:ready` szerveresemény akkor lép, amikor az állapot kész, a resource minden indítása után.
- Az a hívás, amely semmit sem változtat, figyelmen kívül marad; a valódi változásokat legfeljebb 250 ms-onként teszi közzé.
- **Ha egy játékos kiválthatja valamelyik hívásodat** (gomb, menü), korlátozd a saját oldaladon, például játékosonként néhány másodpercenként egy hívásra. Minden valódi változás minden játékoshoz eljut.
- A felirat szövege egyszerű szöveg: a `~`, `<` és `>` (játékbeli formázókódok) el vannak utasítva.

## Kliens exportok

A játékosra nézve helyiek.

| Export | Szerep |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Helyi előnézet, amely megszűnik, amikor a játékos elhagyja az interiort (egyszerre legfeljebb 32) |
| `GetActive(id)` | A tényleges választások ezen a kliensen, vagy `nil, reason` |
| `IsReady(id)` | `true`, amint az interior be van töltve és be van állítva |
| `OnReady(id, cb)` | Egyszer meghívja a `cb(interiorHandle)`-t, amikor az interior be van töltve és be van állítva |
| `GetInteriorAt(coords)` | Az ezeken a koordinátákon lévő kezelt interior katalógus-id-je, vagy `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | A játék bármely IPL-je név szerint, build-ellenőrzéssel, ha a build ismert |
| `ListInteriors(filter?)` / `GetInterior(id)` | Mint a szerveren, az elérhetőséget ennek a kliensnek a játékával ellenőrzi |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

A helyi `disdev-ipl:applied` kliensesemény (`id`, `choices`) belépéskor és minden valódi változás után lép, így az objektumokat elhelyező scriptek nem csinálják újra feleslegesen.

## Mikor használd, és mikor ne

Használd, ha stílusos, szinkronizált interiorokra van szükséged a betöltési logika megírása nélkül. Írj sajátot, ha csak egy IPL-re van szükséged egy buildön, és nulla extra függőséget akarsz: a 2. és 3. oldal elég. Mindkét esetben **egy** IPL-loadert futtass (5. oldal).

## Gyakori hibák

- **A DisDev IPL futtatása egy másik IPL-loaderrel együtt.** Figyelmeztet, de nem állítja le a másikat.
- **A `SetStyle` hívása ciklusban**, vagy egy kliens által kiváltott eseményből a saját oldaladon való korlátozás nélkül.
- **Propok elhelyezése az `OnReady` előtt** (az interior lehet, hogy még nincs betöltve).
- **Annak feltételezése, hogy az interior minden buildön létezik.** Ellenőrizd az `available` / `reason` értékét a `ListInteriors` vagy a `GetInterior` válaszából.
- **Egy másik loader id-inak fixen bekódolása.** Használd a katalógus id-it.

## Források

DisDev IPL forrás: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
