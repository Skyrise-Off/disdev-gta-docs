---
title: "Térképek és MLO-k hozzáadása"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 7
permalink: "/hu/fivem/tutorials/maps.html"
description: "A térképek megváltoztatják a világot: új épületek, propok, utak, vagy MLO-k (egyedi interiorok, amelyekbe be lehet sétálni). A járművekhez hasonlóan ezek is…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Térképek és MLO-k hozzáadása

A térképek megváltoztatják a világot: új épületek, propok, utak, vagy **MLO-k** (egyedi interiorok, amelyekbe be lehet sétálni). A járművekhez hasonlóan ezek is `stream` mappás resource-ok.

## A fájlok

| Fájl | Szerep |
|---|---|
| `.ymap` | Elhelyezés: mely objektumok hová kerülnek, entitások, LOD-távolságok, timecycle zónák |
| `.ytyp` | Archetype-ok: az objektumok definíciói, és MLO esetén az interioré (roomok, portálok) |
| `.ydr` / `.ydd` / `.yft` | Modellek |
| `.ytd` | Textúrák |
| `.ybn` | Ütközések (nélkülük átesel a padlón) |
| `.ymf` (opcionális) | A térkép-függőségek manifestje, általában `_manifest.ymf` |

{: .note }
**Megjegyzés:** A FiveM a nyers XML-ként mentett `.ymap` és `.ytyp` fájlokat is beolvassa, amennyiben a fájl neve `name.ymap` (a végén nincs `.xml`). A játék saját parsere olvassa őket, ezért a viselkedés kissé eltérhet a CodeWalkerétől.

## 1. A resource felépítése

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

A legtöbb térképhez nem kell több: a `stream/` mappában lévő `.ytyp` fájlok automatikusan betöltődnek. Egyes csomagok kifejezett sort kérnek, például `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: kövesd a szerző manifestjét.

## 2. Indítás

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

A térkép-resource-oknak csak el kell indulniuk; a játékosoknak újra kell csatlakozniuk, hogy lássák a szerveren töltött idejük alatt végzett változtatásokat.

## 3. A játék IPL-jei és interiorjai

A GTA V sok interiorja (lakások, irodák, bunkerek, éjszakai klubok, North Yankton…) alapból nincs betöltve. Ezek **IPL-ek**, amelyeket a `RequestIpl`-lel töltesz be (a lista és a loader kódja az [IPL oldalainkon](../../gta-v/places/ipls/index.md)).

A [bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) betölti a térkép hiányzó részeit, és lehetővé teszi, hogy a saját resource-aidból stílusozz sok sztori módos és Online interiort:

1. Töltsd le a legfrissebb release-t, és másold a `bob74_ipl` mappát a `resources/` mappába.
2. Add hozzá az `ensure bob74_ipl` sort a `server.cfg`-hez, azon térképek elé, amelyek ugyanazokat a helyeket módosítják.

{: .warning }
**Figyelem:** Egy egyedi MLO, amelyet olyan helyre tesznek, ahol már játékbeli interior vagy IPL áll, lyukakat, villogást vagy dupla falakat okoz. Olvasd el az MLO README-jét: gyakran megmondja, melyik IPL-t kell letiltani (`RemoveIpl`-lel), vagy melyik bob74_ipl opciót kell kikapcsolni.

## 4. Ellenőrzés a játékban

1. Menj a helyszínre (`/tp x y z` az admin eszközeiddel, vagy egy útpont).
2. Sétálj be: a falaknak szilárdnak, a fényeknek és hangoknak koherensnek kell lenniük.
3. Figyeld az F8-at a streaming-figyelmeztetésekért.

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| A térkép nem látható | A resource nincs elindítva, a fájlok a `stream/`-en kívül vannak, vagy hiányzik a `this_is_a_map` egy olyan térképnél, amelynek kell. |
| Átesel a padlón | Az `.ybn` ütközés hiányzik vagy nincs betöltve; töltsd le a teljes csomagot. |
| Villogó vagy kettőzött épületek | Két térkép ugyanazt a helyet szerkeszti, vagy az eredeti épület még ott van: távolítsd el az egyiket, vagy az ütköző IPL-t. |
| Az interior sötét vagy üres | A játékbeli interiorhoz kell az IPL-je vagy az entity setjei: töltsd be őket a bob74_ipl-lel vagy a `RequestIpl`-lel. |
| A textúrák homályosak vagy hiányoznak a térkép közelében | Túlméretezett textúrák: lásd [Streaming és asset-korlátok](streaming.md). |
| Egy friss frissítés térképe hiányzik | A [játékbuild](../basics/sv-enforcegamebuild.md) túl alacsony. |

## Következő lépések

- [Asset eszközök](asset-tools.md) térképek szerkesztéséhez vagy készítéséhez (CodeWalker, Blender Sollumzzal).

<small>Források: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Megtekintve: 2026-12-13.</small>
