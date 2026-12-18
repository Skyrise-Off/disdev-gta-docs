---
title: "Járművek hozzáadása"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 6
permalink: "/hu/fivem/tutorials/vehicles.html"
description: "Az egyedi járműveket egy resource streameli: a játékosok csatlakozáskor töltik le őket. Két fajtájuk van:"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Járművek hozzáadása

Az egyedi járműveket egy resource streameli: a játékosok csatlakozáskor töltik le őket. Két fajtájuk van:

| Fajta | Mit csinál | Fájlok |
|---|---|---|
| **Add-on** | Új modellt ad hozzá saját spawn névvel, a játék járművei mellé | Modellek a `stream/` mappában **és** `data_file`-lal deklarált meta fájlok |
| **Replace** | Egy meglévő játékmodell kinézetét cseréli (ugyanaz a spawn név, például `police`) | Csak a `stream/` mappában lévő modellek, pontosan az eredetiek nevén |

{: .tip }
**Tipp:** Az add-onokat részesítsd előnyben: nem módosítják a játék saját járműveit, és mellékhatások nélkül eltávolíthatók. Mielőtt hozzáadsz egy modellt, ellenőrizd, hogy nincs-e már a játékban a [járműkatalógusunkban](../../gta-v/vehicles/catalogue/index.md); egy friss modellhez elég lehet egy magasabb [játékbuild](../basics/sv-enforcegamebuild.md).

## 1. Nézd meg a kapott fájlokat

Egy add-on jármű általában ezekkel jön:

| Fájl | Szerep |
|---|---|
| `name.yft`, `name_hi.yft` | Modell (normál és nagy részletességű) |
| `name.ytd` | Textúrák |
| `name+hi.ytd` (opcionális) | Nagy részletességű textúrák |
| `vehicles.meta` | Modellnév, handling név, osztály, hangok, elrendezés, kerekek |
| `carvariations.meta` | Színkombinációk, festések, extrák, kitek |
| `handling.meta` | Vezetési viselkedés (sebesség, tapadás, tömeg) |
| `carcols.meta` (opcionális) | Mod kitek, szirénák és fények |
| `vehiclelayouts.meta` (opcionális) | Szokatlan járművek ülés- és ajtóanimációi |

## 2. A resource felépítése

```text
resources/[vehicles]/myvehicle/
├── fxmanifest.lua
├── stream/
│   ├── myvehicle.yft
│   ├── myvehicle_hi.yft
│   └── myvehicle.ytd
└── data/
    ├── vehicles.meta
    ├── carvariations.meta
    ├── handling.meta
    └── carcols.meta
```

`fxmanifest.lua`:

```lua
fx_version 'cerulean'
game 'gta5'

files {
  'data/vehicles.meta',
  'data/carvariations.meta',
  'data/handling.meta',
  'data/carcols.meta',
}

data_file 'HANDLING_FILE' 'data/handling.meta'
data_file 'VEHICLE_METADATA_FILE' 'data/vehicles.meta'
data_file 'CARCOLS_FILE' 'data/carcols.meta'
data_file 'VEHICLE_VARIATION_FILE' 'data/carvariations.meta'
-- data_file 'VEHICLE_LAYOUTS_FILE' 'data/vehiclelayouts.meta'
```

{: .note }
**Megjegyzés:** Minden `data_file`-ban megnevezett fájlt a `files`-ban is fel kell sorolni, különben a kliensek sosem kapják meg. A `stream` mappához nem kell sor: minden benne lévő automatikusan streamelődik.

Egy **replace** esetén a resource-nak csak az `fx_version`, a `game` és a `stream/` mappa kell az eredeti nevű fájlokkal (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Indítás

```cfg
ensure myvehicle
```

Majd `refresh` és `ensure myvehicle` a konzolban, vagy indítsd újra a szervert. Az új modell betöltéséhez csatlakozz újra.

## 4. A spawn tesztelése

1. Keresd meg a modellnevet: a `vehicles.meta` `<modelName>` értéke (nem egy zip fájlneve).
2. Spawnold a frameworköd admin parancsával (`/car myvehicle` ESX-en, QBCore-on és Qboxon, admin joggal), vagy egy kis tesztscripttel:

```lua
RegisterCommand('testveh', function(_, args)
  local model = joaat(args[1] or 'myvehicle')
  if not IsModelInCdimage(model) or not IsModelAVehicle(model) then
    return print('Model not found: check the stream folder, the manifest and the game build')
  end
  RequestModel(model)
  while not HasModelLoaded(model) do Wait(0) end
  local ped = PlayerPedId()
  local veh = CreateVehicle(model, GetEntityCoords(ped), GetEntityHeading(ped), true, false)
  SetPedIntoVehicle(ped, veh, -1)
  SetModelAsNoLongerNeeded(model)
end, false)
```

3. Hogy a `NULL` vagy `CARNOTFOUND` helyett rendes név jelenjen meg, adj hozzá egy szövegbejegyzést a kliensen: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, ahol a kulcs a `vehicles.meta` `<gameName>` értéke.

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| „Model not found” / semmi sem spawnol | A mappa nincs elindítva, a fájlok a `stream/`-en kívül vannak, rossz a modellnév, vagy egy játékmodellhez magasabb [build](../basics/sv-enforcegamebuild.md) kell. |
| A jármű láthatatlan vagy hiányoznak a textúrák | Túlméretezett textúrák: lásd [Streaming és asset-korlátok](streaming.md). |
| Úgy vezethető, mint egy másik autó | A `vehicles.meta` `handlingName` értéke nem egyezik a `handling.meta` egyik `handlingName` értékével sem, vagy két resource ugyanazt a handling nevet definiálja. |
| A név `NULL` | Add hozzá a szövegbejegyzést (4.3. lépés). |
| Játékösszeomlás, amikor az autó megjelenik | Hibás modell- vagy meta fájl; távolítsd el a resource-okat egyenként, hogy megtaláld, és ellenőrizd, hogy a `carcols.meta` kit ID-i egyediek. |
| Két csomag harcol ugyanazért az autóért | Két resource ugyanazt a fájlnevet streameli: tarts meg egyet. |

## Következő lépések

- [Streaming és asset-korlátok](streaming.md).

<small>Források: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Megtekintve: 2026-12-13.</small>
