---
title: "Kleding toevoegen"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 8
permalink: "/nl/fivem/tutorials/clothing.html"
description: "Add-onkleding voegt nieuwe stukken toe aan de multiplayerpersonages (mp_m_freemode_01 voor mannen, mp_f_freemode_01 voor vrouwen) zonder de eigen kleding…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kleding toevoegen

Add-onkleding voegt nieuwe stukken toe aan de multiplayerpersonages (`mp_m_freemode_01` voor mannen, `mp_f_freemode_01` voor vrouwen) zonder de eigen kleding van de game te vervangen. Packs met uniformen (vaak EUP-stijl genoemd) werken zo.

{: .warning }
**Let op:** Gebruik alleen packs waarvoor je de rechten hebt. Veel uniformpacks vallen onder de voorwaarden van hun auteurs; streem geen inhoud uit betaalde of gelekte packs.

## Hoe een add-onpack wordt genoemd

Elk pack heeft een **collectienaam**, bijvoorbeeld `mp_m_freemode_01_mypack`. Elk bestand van het pack begint ermee:

| Bestand | Rol |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Lijst met drawables en texturen van het pack voor het mannelijke model |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 van component `jbib` (tops) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Textuur `a` van die drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Een prop (hoeden: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (optioneel) | Winkelgegevens (`SHOP_PED_APPAREL_META_FILE`) |

Dezelfde set bestaat met `mp_f_freemode_01` voor het vrouwelijke model. Namen zijn allemaal kleine letters.

## 1. De resource bouwen

Tools zoals grzyClothTool of durty-cloth-tool genereren de hele resource uit je modellen. Een typisch resultaat:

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
**Opmerking:** De `.meta`-bestanden zijn alleen nodig voor winkelgegevens (namen, prijzen, outfits die de eigen winkels van de game gebruiken). Zonder worden de stukken nog steeds gestreamd en zijn ze op index te selecteren.

## 2. Hem starten

```cfg
ensure mypack
```

Start kledingpacks vóór de resource van je kledingmenu. Verbind opnieuw om ze te laden.

## 3. De limieten kennen

| Limiet | Waarde (door de community getest, wisselt per build) |
|---|---|
| Drawables per component, per `.ymt` | 128 (`000` tot `127`); splits grotere sets over meerdere packs |
| Texturen per drawable | 26 (`a` tot `z`) |
| `.ymt`-bestanden per geslacht | ongeveer 80 tot 100 in totaal, de game inbegrepen; te veel laten `SetPlayerModel` crashen |
| Props in de hele game, per geslacht | ongeveer 255 (game en add-ons samen) |

{: .tip }
**Tip:** Voeg kleine packs met een kledingtool samen tot een paar grotere: het aantal `.ymt`-bestanden is de limiet die servers het eerst bereiken.

## 4. Kleding op de juiste manier opslaan in scripts

Elke gameupdate voegt officiële collecties toe **vóór** de eigen collecties, dus de globale index van een add-onstuk verandert na een wijziging van de [build](../basics/sv-enforcegamebuild.md). Sla een stuk op als **collectienaam + lokale index** met de collectienatives (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), dan blijven outfits na updates werken.

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| Stukken verschijnen niet in het menu | Pack niet gestart, namen komen niet overeen met de collectienaam van de `.ymt`, of het menu cachet oude aantallen: herstart het. |
| Crash bij het wisselen van het spelermodel | Te veel `.ymt`-bestanden per geslacht: voeg packs samen. |
| Onzichtbare lichaamsdelen of gaten | Het stuk verbergt huid die het niet zou moeten verbergen, of een verkeerde variant `_u`/`_r`; corrigeer in de kledingtool. |
| Verkeerde stukken na een wijziging van de gamebuild | Globale indexen zijn verschoven: sla op basis van collecties op (stap 4). |
| Texturen wazig of ontbrekend | Te grote `.ytd`: zie [Streaming en assetlimieten](streaming.md). |

## Volgende stappen

- [Streaming en assetlimieten](streaming.md).

<small>Bronnen: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Geraadpleegd op 2026-12-13.</small>
