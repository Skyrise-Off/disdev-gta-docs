---
title: "Keretrendszer telepítése"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 4
permalink: "/hu/fivem/tutorials/framework.html"
description: "A framework karaktereket, jobokat, pénzt és tárgyakat ad a szerveredhez. Szerverenként egyet válassz: ESX Legacy, QBCore vagy Qbox (összehasonlítva a…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Keretrendszer telepítése

A framework karaktereket, jobokat, pénzt és tárgyakat ad a szerveredhez. Szerverenként **egyet** válassz: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) vagy [Qbox](../frameworks/qbox.md) (összehasonlítva a [Framework-összehasonlításban](../frameworks/comparison.md)). A leggyorsabb és legbiztonságosabb mód egy txAdmin recept.

## Mielőtt elkezded

- Egy txAdminos szerver ([Windows](install-windows.md) vagy [Linux](install-linux.md)).
- Egy MariaDB adatbázis és felhasználó ([Adatbázis beállítása](database.md)).
- A licenckulcsod a [Cfx Portalról](https://portal.cfx.re/).

## 1. txAdmin recepttel (ajánlott)

1. Indíts új szerverprofilt a txAdminban (első indítás, vagy friss telepítésnél *Settings* → *Master Actions* → reset).
2. Válaszd a **Popular Recipes** részt és a frameworköt: *ESX Legacy*, *QBCore Framework* vagy *QBox Framework*.
3. Tartsd meg a javasolt adatmappát, és nyisd meg a **Recipe Deployert**.
4. Illeszd be a licenckulcsot. Nyisd meg az adatbázis-beállításokat: host `localhost`, port `3306`, az adatbázis-felhasználód, jelszavad és az adatbázis neve.
5. Kattints a **Run Recipe** gombra. A recept letölti a resource-okat, importálja az SQL-t, és megírja a `server.cfg` fájlt.
6. Olvasd el a generált `server.cfg`-t, tarts egy másolatot, majd **Save & Run Server**.
7. QBCore-on hagyd befejeződni az első indítást: egyszer telepíti a Node-csomagokat (yarn).

{: .tip }
**Tipp:** A recept összhangban lévő verziókat ad, amelyek a megfelelő sorrendben indulnak. Ugyanennek a kézi újraépítése az „nem indul” kérdések fő forrása.

## 2. Kézzel

Töltsd le a legfrissebb release-eket a GitHubról (nem a zöld *Code* gombbal, ha van release), told őket a `resources/` mappába, importáld az SQL fájlokat, majd indítsd őket ebben a sorrendben.

**ESX Legacy** (importáld az `es_extended.sql` fájlt, majd az egyes addonok SQL-jét):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (importáld a `qbcore.sql` fájlt):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync és friss ox_lib és ox_inventory szükséges):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Figyelem:** A frameworknek minden, azt használó resource előtt kell indulnia, az oxmysql-nek pedig a framework előtt. A túl korán induló resource hibákkal bukik, például `attempt to index a nil value (global 'ESX')`.

## 3. Az ox resource-ok

A legtöbb modern script az Overextended resource-okra támaszkodik, bármelyik framework mellett (részletek: [Resource-ok](../resources.md) és [Könyvtárak](../libraries.md)):

| Resource | Mit csinál | Megjegyzés |
|---|---|---|
| `ox_lib` | Közös UI- és segédkönyvtár (menük, értesítések, callbackek, zónák) | Manifestben töltsd be: `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Adatbázis-hozzáférés | Elsőként indul, kell neki a `mysql_connection_string` |
| `ox_inventory` | Slotos inventory, tárgyak, boltok, stashek | A tárgyak az `ox_inventory/data/items.lua`-ban vannak; közvetlenül a framework után indul |
| `ox_target` | „Harmadik szem” interakció-célzás | Azok a scriptek előtt indul, amelyek targeteket adnak hozzá |

## 4. Ellenőrzés

1. Figyeld a konzolt indulás közben: minden resource-sornak piros hibák nélkül kell végződnie.
2. Csatlakozz, hozz létre karaktert, nyisd meg az inventoryt.
3. Adj magadnak adminjogot ACE-vel (lásd [Alapvető biztonság](security.md)).

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| A recept letöltés közben hibázik | GitHub rate limit vagy hálózati gond: futtasd újra kicsit később. |
| `Table 'fivem.users' doesn't exist` (ESX) vagy `players` (QBCore) | A framework SQL-je nem a megfelelő adatbázisba lett importálva. |
| A Qbox nem hajlandó elindulni | A OneSync ki van kapcsolva, az `inventory:framework` nincs beállítva, vagy az ox_lib/ox_inventory túl régi. |
| Az inventory üres vagy hiányoznak a tárgyak | Az ox_inventory a framework előtt indult, vagy a tárgy nincs definiálva az `items.lua`-ban. |
| Fekete képernyő a karakterkészítésnél | Egy másik framework skin- vagy multicharacter-resource-a keveredett be: használd a recept készletét. |

## Következő lépések

- [Egy resource telepítése](resource.md).

<small>Források: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Megtekintve: 2026-12-13.</small>
