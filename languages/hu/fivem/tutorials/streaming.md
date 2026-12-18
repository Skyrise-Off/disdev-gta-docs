---
title: "Streaming és asset-korlátok"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 9
permalink: "/hu/fivem/tutorials/streaming.html"
description: "A „streaming” az, ahogy a FiveM elküldi az egyedi játékfájlokat (modellek, textúrák, térképek, ütközések) a játékosoknak, és a játék saját fájljaihoz…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming és asset-korlátok

A „streaming” az, ahogy a FiveM elküldi az egyedi játékfájlokat (modellek, textúrák, térképek, ütközések) a játékosoknak, és a játék saját fájljaihoz hasonlóan betölti őket. Egyszerű használni, de a nehéz assetek a láthatatlan autók, a hiányzó textúrák és a hosszú letöltések első számú okai.

## Hogyan működik a stream mappa

- A resource `stream/` mappájában lévő minden fájl (az almappákat is beleértve) elküldésre kerül a klienseknek, és regisztrálódik a játékban. Manifest-sor nem kell hozzá.
- A FiveM for GTAV Enhanced-en a `stream_enhanced/` mappa a `stream/` **helyett** töltődik be, ha létezik. Egy resource mindkettőt szállíthatja, hogy a Legacy-t és az Enhanced-et is támogassa.
- A fájlokat **név** szerint párosítja. Két resource, amely a `police.yft`-t streameli, harcol: az nyer, amelyik később indult. A játékfájl nevét viselő fájl lecseréli azt.
- Az adatfájlok (`.meta`) nem streamelődnek: deklaráld őket `files`-szal és `data_file`-lal (lásd [Járművek hozzáadása](vehicles.md)).

| Kiterjesztés | Tartalom |
|---|---|
| `.yft` | Fragment modell (járművek, törhető objektumok) |
| `.ydr` | Drawable modell (propok) |
| `.ydd` | Drawable dictionary (ruhák, ped-részek) |
| `.ytd` | Textúra-dictionary |
| `.ybn` | Ütközés |
| `.ymap` / `.ytyp` | Térképi elhelyezés / archetype-ok |
| `.ymt` | Ped-variációs adatok (ruhák) |
| `.ypt` | Részecskeeffektek |

## 1. Figyeld a méretfigyelmeztetéseket

Amikor egy resource elindul, a szerverkonzol ellenőrzi az egyes streamelt asseteket. Egy méret felett figyelmeztetést ír ki, például:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Figyelem:** Minden figyelmeztetést kezelj hibaként. A közösségi cél **assetenként 16 MiB fizikai memória alatt**; a figyelmeztetések 32 és 48 MiB felett hangosabbak. Ezek a küszöbök közösségi tesztelésből származnak, nem hivatalos Cfx-táblázatból.

## 2. A textúrák optimalizálása

A textúrák (`.ytd`) szinte mindig a gond: egyetlen 4096×4096-os textúra többet nyom, mint egy egész jól elkészített autó.

1. Nyisd meg a `.ytd`-t egy textúraszerkesztőben ([Asset eszközök](asset-tools.md): CodeWalker vagy OpenIV), és exportáld a textúrákat.
2. Kicsinyítsd le a nagyokat: a 4096 → 2048 vagy 1024 a legtöbb felületnél láthatatlan a játékban. A méreteket tartsd kettő hatványainak (512, 1024, 2048).
3. Tömörített DXT formátumokban ments: DXT1 (BC1) átlátszóság nélkül, DXT5 (BC3) átlátszósággal. A tömörítetlen formátumok (A8R8G8B8) négy-nyolcszor nagyobbak.
4. Generálj mipmapeket, különben a textúra távolról villog és több memóriát fogyaszt.
5. Importáld vissza a `.ytd`-be, és ellenőrizd újra a konzolt.

{: .tip }
**Tipp:** A forráscsomagot egyszer javítsd, ne minden szerveren: ha assetet árulsz vagy osztasz meg, eleve 16 MiB alatt szállítsd.

## 3. Tartsd észszerűen a letöltéseket

- Minden játékos letölti mindazt, amit streamelsz, amikor először csatlakozik, és minden változás után újra. Távolítsd el, amit nem használsz.
- A sok kis fájlt néhány resource-ban csoportosítsd, ne több száz apróban.
- A kevés memóriával rendelkező játékosok csökkenthetik az `str_maxVehicleTextureRes` értékét (kliensonzol, alapértelmezés `1024`), hogy korlátozzák a járműtextúrákat, a minőség rovására.

## 4. Legacy és Enhanced

A GTA V Legacy-hez (Gen8) készült asseteket át kell alakítani a FiveM for GTAV Enhanced-hez (Gen9). A Cfx **Alchemist** eszköze (Windows 11, a [Cfx Portalról](https://portal.cfx.re/)) átalakít egy mappányi Legacy assetet, és megtisztíthatja („refine”) a régi eszközökkel készült Legacy asseteket is. Az átalakított fájlokat tedd a `stream_enhanced/` mappába.

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| Az autó vagy prop láthatatlan, vagy csak alacsony részletességű | Túlméretezett asset: kicsinyítsd a textúráit. |
| A textúrák vezetés közben be- és kiugranak | Túl sok streamelt memória a játékos körül: előbb a legnagyobb `.ytd` fájlokat optimalizáld. |
| Ugyanarra a névre két különböző modell jelenik meg | Két resource ugyanazt a nevű fájlt streameli: nevezd át vagy távolítsd el az egyiket. |
| A változások nem láthatók | `refresh`, indítsd újra a resource-ot, és csatlakozz újra (a kliensek gyorsítótárazzák a streamelt fájlokat). |
| Az asset Legacy-n működik, Enhanced-en nem | Nincs átalakítva: futtasd át az Alchemisten, és használd a `stream_enhanced/` mappát. |

## Következő lépések

- [Asset eszközök](asset-tools.md).

<small>Források: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Megtekintve: 2026-12-13.</small>
