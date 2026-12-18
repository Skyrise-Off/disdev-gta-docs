---
title: "Ruhák hozzáadása"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 8
permalink: "/hu/fivem/tutorials/clothing.html"
description: "Az add-on ruhák új darabokat adnak a multiplayer karakterekhez (mp_m_freemode_01 a férfiaknak, mp_f_freemode_01 a nőknek) anélkül, hogy lecserélnék a játék…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ruhák hozzáadása

Az add-on ruhák új darabokat adnak a multiplayer karakterekhez (`mp_m_freemode_01` a férfiaknak, `mp_f_freemode_01` a nőknek) anélkül, hogy lecserélnék a játék saját ruháit. Az egyenruhacsomagok (gyakran EUP-stílusú csomagoknak hívják őket) így működnek.

{: .warning }
**Figyelem:** Csak olyan csomagokat használj, amelyekhez jogod van. Sok egyenruhacsomag a szerzői feltételei alá tartozik; ne streameld fizetős vagy kiszivárgott csomagokból kinyert tartalmat.

## Hogyan van elnevezve egy add-on csomag

Minden csomagnak van egy **gyűjteménynév**, például `mp_m_freemode_01_mypack`. A csomag minden fájlja ezzel kezdődik:

| Fájl | Szerep |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | A csomag drawable-jeinek és textúráinak listája a férfi modellhez |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | A `jbib` komponens (felsők) 0. drawable-je |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Annak a drawable-nek az `a` textúrája |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Egy prop (kalapok: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (opcionális) | Bolti adatok (`SHOP_PED_APPAREL_META_FILE`) |

Ugyanez a készlet létezik `mp_f_freemode_01`-gyel a női modellhez. A nevek csupa kisbetűsek.

## 1. A resource felépítése

Az olyan eszközök, mint a grzyClothTool vagy a durty-cloth-tool, a modelljeidből előállítják a teljes resource-ot. Egy tipikus eredmény:

```text
resources/[clothing]/mypack/
├── fxmanifest.lua
├── stream/
│   ├── mp_m_freemode_01_mypack.ymt
│   ├── mp_f_freemode_01_mypack.ymt
│   ├── male/          ← subfolders are allowed in stream/
│   │   ├── mp_m_freemode_01_mypack^jbib_000_u.ydd
│   │   └── mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd
│   └── female/
│       └── …
└── mp_m_freemode_01_mypack.meta
```

```lua
fx_version 'cerulean'
game 'gta5'

files { 'mp_m_freemode_01_mypack.meta', 'mp_f_freemode_01_mypack.meta' }
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_m_freemode_01_mypack.meta'
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_f_freemode_01_mypack.meta'
```

{: .note }
**Megjegyzés:** A `.meta` fájlokra csak a bolti adatokhoz van szükség (nevek, árak, a játék saját boltjai által használt szettek). Nélkülük a darabok továbbra is streamelődnek, és index szerint kiválaszthatók.

## 2. Indítás

```cfg
ensure mypack
```

A ruhacsomagokat a ruhamenü-resource előtt indítsd. A betöltésükhöz csatlakozz újra.

## 3. Ismerd a korlátokat

| Korlát | Érték (közösség által tesztelt, a buildtől függően változik) |
|---|---|
| Drawable komponensenként, `.ymt`-nként | 128 (`000`-tól `127`-ig); a nagyobb készleteket oszd fel több csomagra |
| Textúra drawable-nként | 26 (`a`-tól `z`-ig) |
| `.ymt` fájl nemenként | összesen körülbelül 80–100, a játékét is beleértve; a túl sok összeomlasztja a `SetPlayerModel`-t |
| Prop az egész játékban, nemenként | körülbelül 255 (a játék és az add-onok együtt) |

{: .tip }
**Tipp:** Egy ruhaeszközzel olvaszd össze a kis csomagokat néhány nagyobbá: a `.ymt` fájlok száma az a korlát, amelyet a szerverek először elérnek.

## 4. Ruhák mentése helyesen a scriptekben

Minden játékfrissítés hivatalos gyűjteményeket ad hozzá az egyedi **elé**, ezért egy add-on darab globális indexe egy [build](../basics/sv-enforcegamebuild.md) változása után megváltozik. Egy darabot **gyűjteménynév + helyi index** formában ments a gyűjtemény-native-okkal (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), és a szettek frissítések után is működnek.

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| A darabok nem jelennek meg a menüben | A csomag nincs elindítva, a nevek nem egyeznek a `.ymt` gyűjteménynevével, vagy a menü a régi számokat gyorsítótárazza: indítsd újra. |
| Összeomlás a játékosmodell váltásakor | Túl sok `.ymt` fájl nemenként: olvaszd össze a csomagokat. |
| Láthatatlan testrészek vagy lyukak | A darab olyan bőrt takar el, amit nem kellene, vagy rossz `_u`/`_r` változat; javítsd a ruhaeszközben. |
| Rossz darabok egy játékbuild-váltás után | A globális indexek eltolódtak: használj gyűjtemény alapú mentést (4. lépés). |
| A textúrák homályosak vagy hiányoznak | Túlméretezett `.ytd`: lásd [Streaming és asset-korlátok](streaming.md). |

## Következő lépések

- [Streaming és asset-korlátok](streaming.md).

<small>Források: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Megtekintve: 2026-12-13.</small>
