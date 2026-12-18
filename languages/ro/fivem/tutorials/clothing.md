---
title: "Adăugarea hainelor"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 8
permalink: "/ro/fivem/tutorials/clothing.html"
description: "Hainele add-on adaugă piese noi personajelor multiplayer (mp_m_freemode_01 pentru bărbați, mp_f_freemode_01 pentru femei) fără să înlocuiască hainele…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Adăugarea hainelor

Hainele add-on adaugă piese noi personajelor multiplayer (`mp_m_freemode_01` pentru bărbați, `mp_f_freemode_01` pentru femei) fără să înlocuiască hainele proprii ale jocului. Pachetele de uniforme (numite adesea pachete de tip EUP) funcționează așa.

{: .warning }
**Atenție:** Folosește doar pachete pe care ai dreptul să le folosești. Multe pachete de uniforme sunt sub termenii autorilor lor; nu transmite prin streaming conținut extras din pachete plătite sau scurse.

## Cum se numește un pachet add-on

Fiecare pachet are un **nume de colecție**, de exemplu `mp_m_freemode_01_mypack`. Fiecare fișier al pachetului începe cu el:

| Fișier | Rol |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Lista drawables și a texturilor pachetului pentru modelul masculin |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 al componentei `jbib` (topuri) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Textura `a` a acelui drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Un prop (pălării: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (opțional) | Date de magazin (`SHOP_PED_APPAREL_META_FILE`) |

Același set există cu `mp_f_freemode_01` pentru modelul feminin. Numele sunt toate cu litere mici.

## 1. Construiește resursa

Unelte precum grzyClothTool sau durty-cloth-tool generează întreaga resursă din modelele tale. Un rezultat tipic:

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
**Notă:** Fișierele `.meta` sunt necesare doar pentru datele de magazin (nume, prețuri, ținute folosite de magazinele proprii ale jocului). Fără ele, piesele sunt totuși transmise prin streaming și pot fi selectate după index.

## 2. Pornește-o

```cfg
ensure mypack
```

Pornește pachetele de haine înaintea resursei tale de meniu de haine. Reconectează-te ca să le încarci.

## 3. Cunoaște limitele

| Limită | Valoare (testată de comunitate, variază cu build-ul) |
|---|---|
| Drawables pe componentă, pe `.ymt` | 128 (`000` la `127`); împarte seturile mai mari în mai multe pachete |
| Texturi pe drawable | 26 (`a` la `z`) |
| Fișiere `.ymt` pe gen | aproximativ 80 până la 100 în total, jocul inclus; prea multe blochează `SetPlayerModel` |
| Props în tot jocul, pe gen | aproximativ 255 (jocul și add-on-urile la un loc) |

{: .tip }
**Sfat:** Combină pachetele mici în câteva mai mari cu o unealtă de haine: numărul de fișiere `.ymt` este limita pe care serverele o ating prima.

## 4. Salvează hainele corect în scripturi

Fiecare actualizare a jocului adaugă colecții oficiale **înaintea** celor personalizate, deci indexul global al unei piese add-on se schimbă după o schimbare de [build](../basics/sv-enforcegamebuild.md). Salvează o piesă ca **nume de colecție + index local** cu native-urile de colecție (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), iar ținutele continuă să funcționeze după actualizări.

## Depanare

| Problemă | Remediu |
|---|---|
| Piesele nu apar în meniu | Pachetul nu este pornit, numele nu se potrivesc cu numele colecției din `.ymt` sau meniul ține în cache numere vechi: repornește-l. |
| Crash la schimbarea modelului jucătorului | Prea multe fișiere `.ymt` pe gen: combină pachetele. |
| Părți ale corpului invizibile sau goluri | Piesa ascunde piele pe care nu ar trebui sau o variantă `_u`/`_r` greșită; repar-o în unealta de haine. |
| Piese greșite după o schimbare de build al jocului | Indexurile globale s-au deplasat: folosește salvarea bazată pe colecții (pasul 4). |
| Texturi neclare sau lipsă | `.ytd` prea mare: vezi [Streaming și limite de asset-uri](streaming.md). |

## Pașii următori

- [Streaming și limite de asset-uri](streaming.md).

<small>Surse: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Consultat la 2026-12-13.</small>
