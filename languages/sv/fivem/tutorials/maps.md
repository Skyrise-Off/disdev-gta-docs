---
title: "Lägg till kartor och MLO"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 7
permalink: "/sv/fivem/tutorials/maps.html"
description: "Kartor förändrar världen: nya byggnader, props, vägar eller MLO:er (egna interiörer som du kan gå in i). Precis som fordon är de resources med en stream-mapp."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Lägg till kartor och MLO

Kartor förändrar världen: nya byggnader, props, vägar eller **MLO:er** (egna interiörer som du kan gå in i). Precis som fordon är de resources med en `stream`-mapp.

## Filerna

| Fil | Roll |
|---|---|
| `.ymap` | Placering: vilka objekt som hamnar var, entiteter, LOD-avstånd, timecycle-zoner |
| `.ytyp` | Archetypes: definitioner av objekten, och av interiören (rum, portaler) för en MLO |
| `.ydr` / `.ydd` / `.yft` | Modeller |
| `.ytd` | Texturer |
| `.ybn` | Kollisioner (utan dem faller du genom golvet) |
| `.ymf` (valfri) | Manifest för kartberoenden, vanligtvis `_manifest.ymf` |

{: .note }
**Obs:** FiveM läser också `.ymap`- och `.ytyp`-filer som sparats som rå XML, så länge filen heter `name.ymap` (inget `.xml` på slutet). Spelets parser läser dem, så beteendet kan skilja sig något från CodeWalker.

## 1. Bygg resourcen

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

De flesta kartor behöver inget mer: `.ytyp`-filer i `stream/` laddas automatiskt. Vissa paket ber om en uttrycklig rad som `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: följ författarens manifest.

## 2. Starta den

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Kartresources behöver bara startas; spelare måste ansluta på nytt för att se ändringar som gjordes medan de var på servern.

## 3. IPL:er och interiörer i spelet

Många interiörer i GTA V (lägenheter, kontor, bunkrar, nattklubbar, North Yankton…) laddas inte som standard. De är **IPL:er**, som laddas med `RequestIpl` (lista och loaderkod i våra [IPL-sidor](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) laddar de delar av kartan som saknas och låter dig styla många interiörer från story-läget och Online från dina egna resources:

1. Ladda ner den senaste releasen och kopiera mappen `bob74_ipl` till `resources/`.
2. Lägg till `ensure bob74_ipl` i `server.cfg`, före de kartor som ändrar samma platser.

{: .warning }
**Varning:** En egen MLO som placeras där en spelinteriör eller en IPL redan finns ger hål, flimmer eller dubbla väggar. Läs MLO:ns README: den säger ofta vilken IPL som ska stängas av (med `RemoveIpl`) eller vilket alternativ i bob74_ipl som ska slås av.

## 4. Kontrollera i spelet

1. Gå till platsen (`/tp x y z` med dina adminverktyg, eller en waypoint).
2. Gå in: väggarna ska vara solida, och ljus och ljud ska hänga ihop.
3. Håll koll på F8 efter streamingvarningar.

## Felsökning

| Problem | Åtgärd |
|---|---|
| Kartan syns inte | Resourcen är inte startad, filerna ligger utanför `stream/`, eller `this_is_a_map` saknas för en karta som behöver det. |
| Du faller genom golvet | Kollisionen `.ybn` saknas eller är inte laddad; ladda ner hela paketet. |
| Flimmer eller dubbla byggnader | Två kartor ändrar samma plats, eller den ursprungliga byggnaden finns kvar: ta bort en av dem, eller den IPL som krockar. |
| Interiören är mörk eller tom | Spelets interiör behöver sin IPL eller sina entity sets: ladda dem med bob74_ipl eller `RequestIpl`. |
| Texturer suddiga eller saknas nära kartan | För stora texturer: se [Streaming och assetgränser](streaming.md). |
| Kartan från en nyare uppdatering saknas | [Spelbygget](../basics/sv-enforcegamebuild.md) är för lågt. |

## Nästa steg

- [Asset-verktyg](asset-tools.md) för att redigera eller skapa kartor (CodeWalker, Blender med Sollumz).

<small>Källor: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Hämtad 2026-12-13.</small>
