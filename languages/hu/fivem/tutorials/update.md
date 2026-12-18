---
title: "A szerver frissítése"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 11
permalink: "/hu/fivem/tutorials/update.html"
description: "A szerver naprakészen tartása három dolgot jelent: a szerverprogramot (artifactok, bennük a txAdminnal), a resource-aidat, és a játékbuildet, amelyet a…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# A szerver frissítése

A szerver naprakészen tartása három dolgot jelent: a szerverprogramot (artifactok, bennük a txAdminnal), a resource-aidat, és a játékbuildet, amelyet a játékosok betöltenek.

## Miért fontos

- A Cfx a **recommended** artifactot a következő megjelenése után hat hétig, a **latest** artifactot a következő után két hétig támogatja.
- Az elavult szerverek a játékosoknak end-of-support (szürke) vagy end-of-life (piros) figyelmeztetést mutatnak. A három hónapnál régebbi, nem támogatott artifactokkal futó szerverekhez már nem lehet csatlakozni a szerverböngészőből.

## 1. Az artifactok (és a txAdmin) frissítése

A txAdmin a FXServerben van: az artifactok frissítése a txAdmint is frissíti.

1. Jelentsd be az újraindítást, és állítsd le a szervert (txAdmin → *Stop*).
2. **Készíts biztonsági mentést** az artifactok mappájáról (`server/`), a `txData/`-ról és az adatbázisodról.
3. Töltsd le az új **Latest Recommended** buildet ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) vagy [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Töröld a `server/` **tartalmát**, és csomagold ki bele az új buildet. Linuxon: `rm -rf alpine run.sh` abban a mappában, majd `tar xf fx.tar.xz`.
5. Indítsd el a szervert a szokásos módon, és ellenőrizd a konzolt és a txAdmin által mutatott verziót.

{: .warning }
**Figyelem:** Csak az artifactok mappáját cseréld le. A resource-aid, a `server.cfg` és a txAdmin adatai a `txData/` mappában (vagy a szerver-adatmappádban) vannak, és nem szabad törölni őket.

{: .tip }
**Tipp:** Egy új artifactot előbb próbálj ki egy tesztmásolaton, különösen egy *Latest Optional* verziót. Ha valami elromlik, tedd vissza a `server/` mentését: a visszalépés csak mappacsere.

## 2. A resource-ok frissítése

1. Frissítés előtt olvasd el minden resource changelogját vagy kiadási jegyzetét: keresd a **törő változásokat**, az új függőségeket és az SQL-migrációkat.
2. A saját módosításaidat lehetőleg tartsd az eredeti fájlokon kívül (konfigurációs fájlok, `editable` fájlok), hogy egy frissítés ne írja felül őket.
3. Cseréld le a mappát az új release-re, tartsd meg a konfigodat, futtasd az SQL-migrációt, ha van.
4. Először a magot frissítsd, sorrendben: oxmysql → ox_lib → framework → ox_inventory/ox_target → a többi.
5. Indítsd újra a szervert, és olvasd a konzolt.

{: .note }
**Megjegyzés:** A Gittel telepített resource-ok a mappájukban `git pull`-lal frissíthetők; előbb ellenőrizd az ütközéseket a helyi módosításaiddal.

## 3. A játékbuild kiválasztása

A játékbuild dönti el, melyik DLC-tartalom (járművek, ruhák, interiorok) létezik a szervereden. Csak induláskor olvassa be:

```cfg
sv_enforceGameBuild 3889
```

1. Ellenőrizd, hogy a resource-aid támogatják-e a kívánt buildet (a térképek és ruhacsomagok gyakran megnevezik a minimumot).
2. Változtasd meg a sort, indítsd újra az egész szervert, csatlakozz egyszer: a játékosok automatikusan buildet váltanak.
3. Egy buildváltás után ellenőrizd az add-on ruhákat és mindent, ami ruhaindexeket tárol.

Az összes build, alias és hogy mindegyik mit ad hozzá: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| A szerver egy frissítés után nem indul | Állítsd vissza az előző `server/` mappát, majd frissítsd azt a resource-ot, amelyik hibázik (gyakran egy régi, amely egy eltávolított funkciót használ). |
| A txAdmin újra beállítást kér | Törölted a `txData/` mappát, vagy megváltoztattad a helyét: állítsd vissza, vagy indítsd ugyanazzal a `txDataPath`-szal. |
| SQL-hibák egy resource frissítése után | Egy migráció nem lett lefuttatva: alkalmazd a resource SQL-frissítését. |
| Az új DLC-járművek nem spawnolnak | A játékbuild túl alacsony: emeld az `sv_enforceGameBuild` értékét. |
| A játékosok end-of-life figyelmeztetést látnak | Az artifactok túl régiek: frissítsd őket (1. lépés). |

<small>Források: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Megtekintve: 2026-12-13.</small>
