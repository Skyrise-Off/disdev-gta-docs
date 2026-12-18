---
title: "Tilføj tøj"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 8
permalink: "/da/fivem/tutorials/clothing.html"
description: "Tilføjet tøj giver nye stykker til multiplayer-karaktererne (mp_m_freemode_01 til mænd, mp_f_freemode_01 til kvinder) uden at erstatte spillets eget tøj.…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tilføj tøj

Tilføjet tøj giver nye stykker til multiplayer-karaktererne (`mp_m_freemode_01` til mænd, `mp_f_freemode_01` til kvinder) uden at erstatte spillets eget tøj. Pakker med uniformer (ofte kaldt EUP-pakker) fungerer på denne måde.

{: .warning }
**Advarsel:** Brug kun pakker, du har ret til at bruge. Mange uniformspakker er under deres forfatteres vilkår; stream ikke indhold, der er revet ud af betalte eller lækkede pakker.

## Sådan navngives en tilføjet pakke

Hver pakke har et **samlingsnavn** (collection name), for eksempel `mp_m_freemode_01_mypack`. Hver fil i pakken starter med det:

| Fil | Rolle |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Liste over pakkens drawables og teksturer til den mandlige model |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 af komponenten `jbib` (overdele) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Tekstur `a` til den drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | En prop (hatte: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (valgfri) | Butiksdata (`SHOP_PED_APPAREL_META_FILE`) |

Det samme sæt findes med `mp_f_freemode_01` til den kvindelige model. Navne er alle med små bogstaver.

## 1. Byg resourcen

Værktøjer som grzyClothTool eller durty-cloth-tool genererer hele resourcen ud fra dine modeller. Et typisk resultat:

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
**Bemærk:** `.meta`-filerne er kun nødvendige til butiksdata (navne, priser, outfits brugt af spillets egne butikker). Uden dem streames stykkerne stadig og kan vælges via indeks.

## 2. Start den

```cfg
ensure mypack
```

Start tøjpakker før din resource med tøjmenu. Opret forbindelse igen for at indlæse dem.

## 3. Kend grænserne

| Grænse | Værdi (testet af fællesskabet, varierer med builden) |
|---|---|
| Drawables pr. komponent, pr. `.ymt` | 128 (`000` til `127`); del større sæt op i flere pakker |
| Teksturer pr. drawable | 26 (`a` til `z`) |
| `.ymt`-filer pr. køn | cirka 80 til 100 i alt, spillet inkluderet; for mange får `SetPlayerModel` til at gå ned |
| Props i hele spillet, pr. køn | cirka 255 (spillet og tilføjelser tilsammen) |

{: .tip }
**Tip:** Slå små pakker sammen til nogle få større med et tøjværktøj: antallet af `.ymt`-filer er den grænse, servere rammer først.

## 4. Gem tøj på den rigtige måde i scripts

Hver spilopdatering tilføjer officielle samlinger **før** de brugerdefinerede, så det globale indeks for et tilføjet stykke ændres efter et skift af [build](../basics/sv-enforcegamebuild.md). Gem et stykke som **samlingsnavn + lokalt indeks** med samlings-nativesene (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), så virker outfits stadig efter opdateringer.

## Fejlfinding

| Problem | Løsning |
|---|---|
| Stykker vises ikke i menuen | Pakken er ikke startet, navnene svarer ikke til `.ymt`-samlingsnavnet, eller menuen cacher gamle antal: genstart den. |
| Nedbrud, når spillermodellen skiftes | For mange `.ymt`-filer pr. køn: slå pakker sammen. |
| Usynlige kropsdele eller huller | Stykket skjuler hud, det ikke bør, eller en forkert `_u`/`_r`-variant; ret det i tøjværktøjet. |
| Forkerte stykker efter et skift af spilbuild | Globale indeks er flyttet: brug samlingsbaseret lagring (trin 4). |
| Teksturer slørede eller manglende | For stor `.ytd`: se [Streaming og assetgrænser](streaming.md). |

## Næste skridt

- [Streaming og assetgrænser](streaming.md).

<small>Kilder: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Set den 2026-12-13.</small>
