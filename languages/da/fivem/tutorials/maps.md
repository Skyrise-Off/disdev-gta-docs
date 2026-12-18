---
title: "Tilføj kort og MLO"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 7
permalink: "/da/fivem/tutorials/maps.html"
description: "Kort ændrer verdenen: nye bygninger, props, veje eller MLO'er (brugerdefinerede interiører, du kan gå ind i). Ligesom køretøjer er de resources med en…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tilføj kort og MLO

Kort ændrer verdenen: nye bygninger, props, veje eller **MLO'er** (brugerdefinerede interiører, du kan gå ind i). Ligesom køretøjer er de resources med en `stream`-mappe.

## Filerne

| Fil | Rolle |
|---|---|
| `.ymap` | Placering: hvilke objekter der står hvor, entities, LOD-afstande, timecycle-zoner |
| `.ytyp` | Archetypes: definitioner af objekterne og af interiøret (rum, portaler) for en MLO |
| `.ydr` / `.ydd` / `.yft` | Modeller |
| `.ytd` | Teksturer |
| `.ybn` | Kollisioner (uden dem falder du gennem gulvet) |
| `.ymf` (valgfri) | Manifest over kortafhængigheder, som regel `_manifest.ymf` |

{: .note }
**Bemærk:** FiveM læser også `.ymap`- og `.ytyp`-filer gemt som rå XML, så længe filen hedder `name.ymap` (ingen `.xml` til sidst). Spillets parser læser dem, så adfærden kan afvige lidt fra CodeWalker.

## 1. Byg resourcen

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

De fleste kort behøver ikke mere: `.ytyp`-filer i `stream/` indlæses automatisk. Nogle pakker beder om en eksplicit linje som `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: følg forfatterens manifest.

## 2. Start den

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Kortresources behøver kun at starte; spillere skal oprette forbindelse igen for at se ændringer, der blev lavet, mens de var på serveren.

## 3. Spillets IPL'er og interiører

Mange af GTA V's interiører (lejligheder, kontorer, bunkere, natklubber, North Yankton…) indlæses ikke som standard. De er **IPL'er**, der indlæses med `RequestIpl` (liste og loader-kode på vores [IPL-sider](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) indlæser de manglende dele af kortet og lader dig style mange interiører fra historietilstanden og Online fra dine egne resources:

1. Download den seneste release, og kopiér mappen `bob74_ipl` til `resources/`.
2. Tilføj `ensure bob74_ipl` til `server.cfg`, før de kort, der ændrer de samme steder.

{: .warning }
**Advarsel:** En brugerdefineret MLO, der placeres, hvor et spilinteriør eller en IPL allerede står, giver huller, flimmer eller dobbelte vægge. Læs MLO'ens README: den siger ofte, hvilken IPL der skal deaktiveres (med `RemoveIpl`), eller hvilken bob74_ipl-indstilling der skal slås fra.

## 4. Tjek i spillet

1. Gå til stedet (`/tp x y z` med dine admin-værktøjer, eller et waypoint).
2. Gå ind: vægge skal være faste, og lys og lyde skal hænge sammen.
3. Hold øje med F8 for streamingadvarsler.

## Fejlfinding

| Problem | Løsning |
|---|---|
| Kortet er ikke synligt | Resourcen er ikke startet, filer ligger uden for `stream/`, eller `this_is_a_map` mangler for et kort, der har brug for den. |
| Du falder gennem gulvet | Kollisions-`.ybn` mangler eller er ikke indlæst; download den fulde pakke. |
| Flimrende eller dobbelte bygninger | To kort redigerer det samme sted, eller den oprindelige bygning står stadig: fjern det ene, eller den IPL, der er i konflikt. |
| Interiør mørkt eller tomt | Spilinteriøret har brug for sin IPL eller sine entity sets: indlæs dem med bob74_ipl eller `RequestIpl`. |
| Teksturer slørede eller manglende nær kortet | For store teksturer: se [Streaming og assetgrænser](streaming.md). |
| Kort fra en nylig opdatering mangler | [Spilbuilden](../basics/sv-enforcegamebuild.md) er for lav. |

## Næste skridt

- [Asset-værktøjer](asset-tools.md) til at redigere eller oprette kort (CodeWalker, Blender med Sollumz).

<small>Kilder: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Set den 2026-12-13.</small>
