---
title: "Asset-eszközök"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 10
permalink: "/hu/fivem/tutorials/asset-tools.html"
description: "Azok a programok, amelyekkel a közösség GTA V asseteket nyit meg, szerkeszt és hoz létre, és hogy melyik mire való. További linkek a Fejlesztői eszközök…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset-eszközök

Azok a programok, amelyekkel a közösség GTA V asseteket nyit meg, szerkeszt és hoz létre, és hogy melyik mire való. További linkek a [Fejlesztői eszközök](../tools.md) oldalon.

| Eszköz | Mire használd | Ár, licenc |
|---|---|---|
| **CodeWalker** | A játékfájlok böngészése (RPF Explorer), a térkép megtekintése és szerkesztése 3D-ben, propok elhelyezése, `.ymap`/`.ytyp` szerkesztése, textúrák megtekintése és szerkesztése, XML exportálása és importálása | Ingyenes, nyílt forráskódú (GitHub); a release-ek és a nametable-ök a Discordján |
| **OpenIV** | Játékarchívumok böngészése és kibontása, modellek és textúrák megtekintése, `.ytd` és meta fájlok szerkesztése | Ingyenes letöltés, zárt forráskódú; utolsó kiadás 4.1 (2022. január) |
| **Blender + Sollumz** | Modellek (járművek, propok, MLO-k, ruhák), ütközések és LOD-ok létrehozása vagy módosítása, és exportálásuk GTA formátumokba | Mindkettő ingyenes; a Blender GPL, a Sollumz nyílt forráskódú Blender-bővítmény (GitHub) |
| **Alchemist** (Cfx) | Legacy assetek átalakítása a FiveM for GTAV Enhanced-hez, és régi Legacy assetek javítása („refine”) | Ingyenes, Windows 11, a Cfx Portalról |
| **Catalyst** (Cfx) | Részecskeeffektek (`.ypt`) készítése node-gráfokként élő előnézettel, Legacy-hez és Enhanced-hez | A Cfx-től |
| **Ruhaeszközök** (grzyClothTool, durty-cloth-tool) | Add-on ruhacsomagok és `.ymt` fájljaik összeállítása | Közösségi eszközök; olvasd el az egyes licenceket |

## Munkakörnyezet felállítása (Cfx assets manual, 1. rész)

1. **CodeWalker:** töltsd le a legfrissebb release-t a Discordjáról (`#releases`), csomagold ki, indítsd el a *CodeWalker RPF Explorer*-t, mutass rá a GTA V mappádra, és kapcsold be az *Options → Start in Edit Mode* opciót. Töltsd le a hivatkozott frissített `nametables.rpf` fájlt, hogy az assetnevek feloldódjanak.
2. **Blender:** telepítsd az aktuális kiadást a [blender.org](https://www.blender.org/download/) oldalról.
3. **Sollumz:** töltsd le a `Sollumz.zip` fájlt a [release-ek](https://github.com/Sollumz/Sollumz/releases) közül, majd a Blenderben *Edit → Preferences → Get Extensions → Install from Disk*. Fogadd el az opcionális natív könyvtárat, ha kéri: lehetővé teszi a közvetlen bináris importot és exportot.

{: .warning }
**Figyelem:** Másolatokon dolgozz. Soha ne szerkeszd annak a GTA V telepítésnek az RPF-archívumait, amellyel a FiveM-et játszod: a FiveM a resource-okból streameli a változtatásaidat, és egy módosított játéktelepítés elromolhat vagy megjelölhetik. Exportáld, amire szükséged van, szerkeszd, és az eredményt tedd egy resource `stream/` mappájába.

{: .note }
**Megjegyzés:** Az OpenIV és a CodeWalker a játékfájlokat olvassák helyetted; a kinyert assetek továbbra is a Rockstar Games tulajdonában vannak. A saját alkotásaidat oszd meg, ne a játék fájljait.

## Melyik eszköz melyik feladathoz

| Feladat | Eszköz |
|---|---|
| Egy prop nevének és pozíciójának megkeresése | CodeWalker (világnézet, kijelölés) |
| Egy túlméretezett textúra kicsinyítése | CodeWalker vagy OpenIV textúraszerkesztő (lásd [Streaming és asset-korlátok](streaming.md)) |
| Objektumok mozgatása vagy hozzáadása a térképen | CodeWalker (ymap szerkesztés), majd a `.ymap` mentése egy resource-ba |
| Egy MLO vagy új modell építése | Blender + Sollumz, majd a CodeWalker az elhelyezéshez |
| Ruhacsomag készítése | Blender + Sollumz a modellekhez, egy ruhaeszköz a csomaghoz |
| Legacy assetek futtatása Enhanced-en | Alchemist |

## Következő lépések

- [Térképek és MLO-k hozzáadása](maps.md), [Járművek hozzáadása](vehicles.md), [Ruhák hozzáadása](clothing.md).

<small>Források: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Megtekintve: 2026-12-13.</small>
