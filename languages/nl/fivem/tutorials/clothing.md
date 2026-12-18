---
title: "Kleding toevoegen"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 8
permalink: "/nl/fivem/tutorials/clothing.html"
description: "Add-on clothing adds new pieces to the multiplayer characters (mp_m_freemode_01 for men, mp_f_freemode_01 for women) without replacing the game's own…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kleding toevoegen

Add-on clothing adds new pieces to the multiplayer characters (`mp_m_freemode_01` for men, `mp_f_freemode_01` for women) without replacing the game's own clothes. Packs of uniforms (often called EUP-style packs) work this way.

{: .warning }
**Let op:** Use only packs you have the right to use. Many uniform packs are under their authors' terms; do not stream content ripped from paid or leaked packs.

## How an add-on pack is named

Every pack has a **collection name**, for example `mp_m_freemode_01_mypack`. Every file of the pack starts with it:

| File | Role |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | List of the pack's drawables and textures for the male model |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 of component `jbib` (tops) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Texture `a` of that drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | A prop (hats: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (optional) | Shop data (`SHOP_PED_APPAREL_META_FILE`) |

The same set exists with `mp_f_freemode_01` for the female model. Names are all lower case.

## 1. Build the resource

Tools such as grzyClothTool or durty-cloth-tool generate the whole resource from your models. A typical result:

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
**Opmerking:** The `.meta` files are only needed for shop data (names, prices, outfits used by the game's own stores). Without them, the pieces are still streamed and selectable by index.

## 2. Start it

```cfg
ensure mypack
```

Start clothing packs before your clothing menu resource. Reconnect to load them.

## 3. Know the limits

| Limit | Value (community-tested, varies with the build) |
|---|---|
| Drawables per component, per `.ymt` | 128 (`000` to `127`); split bigger sets into several packs |
| Textures per drawable | 26 (`a` to `z`) |
| `.ymt` files per gender | about 80 to 100 in total, game included; too many crash `SetPlayerModel` |
| Props in the whole game, per gender | about 255 (game and add-ons together) |

{: .tip }
**Tip:** Merge small packs into a few bigger ones with a cloth tool: the number of `.ymt` files is the limit servers reach first.

## 4. Save clothes the right way in scripts

Each game update adds official collections **before** the custom ones, so the global index of an add-on piece changes after a [build](../basics/sv-enforcegamebuild.md) change. Save a piece as **collection name + local index** with the collection natives (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), and outfits keep working after updates.

## Troubleshooting

| Problem | Fix |
|---|---|
| Pieces do not appear in the menu | Pack not started, names not matching the `.ymt` collection name, or the menu caches old counts: restart it. |
| Crash when changing the player model | Too many `.ymt` files per gender: merge packs. |
| Invisible body parts or holes | The piece hides skin it should not, or a wrong `_u`/`_r` variant; fix in the cloth tool. |
| Wrong pieces after a game build change | Global indexes shifted: use collection-based saving (step 4). |
| Textures blurry or missing | Oversized `.ytd`: see [Streaming and asset limits](streaming.md). |

## Next steps

- [Streaming and asset limits](streaming.md).

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Geraadpleegd op 2026-12-13.</small>
