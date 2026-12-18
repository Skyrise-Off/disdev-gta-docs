---
title: "Lägg till kläder"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 8
permalink: "/sv/fivem/tutorials/clothing.html"
description: "Tilläggskläder lägger till nya plagg på multiplayer-karaktärerna (mp_m_freemode_01 för män, mp_f_freemode_01 för kvinnor) utan att ersätta spelets egna…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Lägg till kläder

Tilläggskläder lägger till nya plagg på multiplayer-karaktärerna (`mp_m_freemode_01` för män, `mp_f_freemode_01` för kvinnor) utan att ersätta spelets egna kläder. Uniformspaket (ofta kallade EUP-paket) fungerar så.

{: .warning }
**Varning:** Använd bara paket som du har rätt att använda. Många uniformspaket omfattas av sina författares villkor; streama inte innehåll som rippats från betalda eller läckta paket.

## Så namnges ett tilläggspaket

Varje paket har ett **samlingsnamn**, till exempel `mp_m_freemode_01_mypack`. Varje fil i paketet börjar med det:

| Fil | Roll |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Lista över paketets drawables och texturer för den manliga modellen |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 för komponenten `jbib` (överdelar) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Textur `a` för den drawablen |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | En prop (hattar: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (valfri) | Butiksdata (`SHOP_PED_APPAREL_META_FILE`) |

Samma uppsättning finns med `mp_f_freemode_01` för den kvinnliga modellen. Alla namn skrivs med gemener.

## 1. Bygg resourcen

Verktyg som grzyClothTool eller durty-cloth-tool genererar hela resourcen från dina modeller. Ett typiskt resultat:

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
**Obs:** `.meta`-filerna behövs bara för butiksdata (namn, priser, outfits som används av spelets egna butiker). Utan dem streamas plaggen ändå och kan väljas via index.

## 2. Starta den

```cfg
ensure mypack
```

Starta klädpaket före resourcen för din klädmeny. Anslut på nytt för att ladda dem.

## 3. Känn till gränserna

| Gräns | Värde (testat av communityn, varierar med bygget) |
|---|---|
| Drawables per komponent, per `.ymt` | 128 (`000` till `127`); dela större uppsättningar i flera paket |
| Texturer per drawable | 26 (`a` till `z`) |
| `.ymt`-filer per kön | cirka 80 till 100 totalt, spelets egna inräknade; för många kraschar `SetPlayerModel` |
| Props i hela spelet, per kön | cirka 255 (spelet och tilläggen tillsammans) |

{: .tip }
**Tips:** Slå ihop små paket till några få större med ett klädverktyg: antalet `.ymt`-filer är den gräns som servrar når först.

## 4. Spara kläder på rätt sätt i skript

Varje speluppdatering lägger till officiella samlingar **före** de egna, så det globala indexet för ett tilläggsplagg ändras efter en ändring av [bygget](../basics/sv-enforcegamebuild.md). Spara ett plagg som **samlingsnamn + lokalt index** med samlings-natives (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), så fungerar outfits även efter uppdateringar.

## Felsökning

| Problem | Åtgärd |
|---|---|
| Plaggen syns inte i menyn | Paketet är inte startat, namnen matchar inte `.ymt`-samlingens namn, eller menyn cachar gamla antal: starta om den. |
| Krasch när spelarmodellen byts | För många `.ymt`-filer per kön: slå ihop paket. |
| Osynliga kroppsdelar eller hål | Plagget döljer hud det inte borde, eller en felaktig `_u`/`_r`-variant; rätta i klädverktyget. |
| Fel plagg efter en ändring av spelbygget | Globala index har förskjutits: använd sparande baserat på samlingar (steg 4). |
| Texturer suddiga eller saknas | För stor `.ytd`: se [Streaming och assetgränser](streaming.md). |

## Nästa steg

- [Streaming och assetgränser](streaming.md).

<small>Källor: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Hämtad 2026-12-13.</small>
