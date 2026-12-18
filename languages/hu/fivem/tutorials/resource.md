---
title: "Erőforrás telepítése"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 5
permalink: "/hu/fivem/tutorials/resource.html"
description: "A resource egy fxmanifest.lua fájlt tartalmazó mappa (lásd A resource felépítése). Telepíteni annyit jelent: a mappát a megfelelő helyre tenni, a szükséges…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Erőforrás telepítése

A resource egy `fxmanifest.lua` fájlt tartalmazó mappa (lásd [A resource felépítése](../basics/resource-structure.md)). Telepíteni annyit jelent: a mappát a megfelelő helyre tenni, a szükséges dolgok után indítani, és olvasni a konzolt.

## 1. A mappa a helyére tétele

1. Töltsd le a resource-ot. Ha a szerző ad ki **release** zipet, azt vedd: a tároló forráskódját esetleg le kell fordítani (NUI), vagy újabb, mint a dokumentáció.
2. Csomagold ki. Az a mappa, amely a `fxmanifest.lua`-t tartalmazza, a resource; a neve a resource neve.
3. Szükség esetén nevezd át a mappát: a `mything-main`-nek `mything`-gé kell válnia, ha a README vagy más resource-ok a `mything`-re hivatkoznak.
4. Told a `resources/` mappába, akár egy szögletes zárójeles kategóriamappán belül:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Figyelem:** Ne ágyazd be kétszer a mappát (`resources/mything/mything/fxmanifest.lua`): a szerver ekkor nem lát manifestet, és a resource nem létezik.

## 2. A függőségek elolvasása

Nyisd meg a `fxmanifest.lua`-t és a README-t. Keresd:

- a `dependencies { ... }` vagy `dependency '...'` sort: azok a resource-ok, amelyeknek előbb kell futniuk (`ox_lib`, `oxmysql`, egy framework);
- a `'@ox_lib/init.lua'` vagy `'@oxmysql/lib/MySQL.lua'` bejegyzést a scriptlistákban: ugyanaz;
- egy importálandó `.sql` fájlt ([Adatbázis beállítása](database.md), 4. lépés);
- az inventorydba felveendő tárgyakat, egy kitöltendő `config.lua`-t.

## 3. Hozzáadás a server.cfg-hez

Adj hozzá egy `ensure` sort a függőségei **után**:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

Az `ensure [standalone]` egy kategóriamappa minden resource-át elindítja, ábécésorrendben. Ha a sorrend számít, a egymástól függő resource-okat nevezd meg egyenként.

## 4. Indítás teljes újraindítás nélkül

A szerverkonzolban vagy a txAdmin *Live Console* oldalán:

```cfg
refresh
ensure mything
```

A `refresh` beolvastatja a szerverrel az új vagy módosult manifesteket; az `ensure` elindítja a resource-ot, vagy újraindítja, ha már fut (a `restart mything` ugyanezt teszi egy futóval, a `stop mything` leállítja).

{: .tip }
**Tipp:** A `fxmanifest.lua` módosítása, fájlok vagy streamelt assetek hozzáadása `refresh`-t, majd a resource újraindítását igényli. Az új streamelt modellek megtekintéséhez a játékosoknak újra kell csatlakozniuk.

## 5. A hibák elolvasása

- **Szerverkonzol** (vagy txAdmin): a szerverscriptek hibái, SQL-hibák, hiányzó függőségek.
- **Kliensonzol**: játékban nyomd meg az **F8**-at a kliensscriptek és a NUI hibáiért.
- A hibák megnevezik a fájlt és a sort: `@mything/client/main.lua:42: attempt to index a nil value`.

## Hibaelhárítás

| Konzolüzenet | Jelentése | Megoldás |
|---|---|---|
| `Couldn't find resource mything` | Nincs ilyen nevű mappa `fxmanifest.lua`-val | Ellenőrizd a mappa nevét és a beágyazást, majd `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Egy függőség hiányzik vagy nincs elindítva | Telepítsd, és `ensure`-öd korábban. |
| `attempt to index a nil value (global 'ESX')` (vagy `QBCore`, `lib`) | A framework vagy az ox_lib a resource után töltődött be, vagy nincs deklarálva a manifestjében | Javítsd az indítási sorrendet; ellenőrizd, hogy a resource a te frameworködhöz készült-e. |
| `No such export ... in resource ...` | Rossz resource-név vagy verzió | Telepítsd a README által kért verziót. |
| `Table ... doesn't exist` | Az SQL nem lett importálva | Importáld a resource `.sql` fájlját. |
| A NUI üres marad | A NUI-fájlok nincsenek lefordítva, vagy hiányoznak a `files`-ból | A release zipet használd, ne a nyers forrást. |

## Következő lépések

- [Járművek](vehicles.md), [térképek](maps.md) vagy [ruhák](clothing.md) hozzáadása.

<small>Források: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Megtekintve: 2026-12-13.</small>
