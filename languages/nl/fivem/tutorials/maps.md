---
title: "Kaarten en MLO's toevoegen"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 7
permalink: "/nl/fivem/tutorials/maps.html"
description: "Kaarten veranderen de wereld: nieuwe gebouwen, props, wegen of MLO's (eigen interieurs waar je naar binnen kunt lopen). Net als voertuigen zijn het…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kaarten en MLO's toevoegen

Kaarten veranderen de wereld: nieuwe gebouwen, props, wegen of **MLO's** (eigen interieurs waar je naar binnen kunt lopen). Net als voertuigen zijn het resources met een map `stream`.

## De bestanden

| Bestand | Rol |
|---|---|
| `.ymap` | Plaatsing: welke objecten waar komen, entiteiten, LOD-afstanden, timecyclezones |
| `.ytyp` | Archetypes: definities van de objecten en, bij een MLO, van het interieur (kamers, portalen) |
| `.ydr` / `.ydd` / `.yft` | Modellen |
| `.ytd` | Texturen |
| `.ybn` | Collisions (zonder die val je door de vloer) |
| `.ymf` (optioneel) | Manifest van kaartafhankelijkheden, meestal `_manifest.ymf` |

{: .note }
**Opmerking:** FiveM leest ook `.ymap`- en `.ytyp`-bestanden die als ruwe XML zijn opgeslagen, zolang het bestand `name.ymap` heet (geen `.xml` aan het eind). De parser van de game leest ze, dus het gedrag kan iets afwijken van CodeWalker.

## 1. De resource bouwen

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

De meeste kaarten hebben niets meer nodig: `.ytyp`-bestanden in `stream/` worden automatisch geladen. Sommige packs vragen om een expliciete regel zoals `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: volg het manifest van de auteur.

## 2. Hem starten

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Kaartresources hoeven alleen te starten; spelers moeten opnieuw verbinden om wijzigingen te zien die zijn gemaakt terwijl ze op de server waren.

## 3. IPL's en interieurs van de game

Veel interieurs van GTA V (appartementen, kantoren, bunkers, nachtclubs, North Yankton…) worden standaard niet geladen. Het zijn **IPL's**, geladen met `RequestIpl` (lijst en loadercode in onze [IPL-pagina's](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) laadt de ontbrekende delen van de kaart en laat je veel interieurs van de verhaalmodus en van Online vanuit je eigen resources stileren:

1. Download de nieuwste release en kopieer de map `bob74_ipl` naar `resources/`.
2. Voeg `ensure bob74_ipl` toe aan `server.cfg`, vóór de kaarten die dezelfde plekken veranderen.

{: .warning }
**Let op:** Een eigen MLO die is geplaatst waar al een gameinterieur of een IPL staat, geeft gaten, geflikker of dubbele muren. Lees de README van de MLO: die zegt vaak welke IPL je moet uitschakelen (met `RemoveIpl`) of welke optie van bob74_ipl je moet uitzetten.

## 4. In de game controleren

1. Ga naar de plek (`/tp x y z` met je admintools, of een waypoint).
2. Loop naar binnen: muren moeten solide zijn en lichten en geluiden samenhangend.
3. Houd F8 in de gaten voor streamingwaarschuwingen.

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| Kaart niet zichtbaar | Resource niet gestart, bestanden buiten `stream/`, of `this_is_a_map` ontbreekt bij een kaart die het nodig heeft. |
| Je valt door de vloer | Collision `.ybn` ontbreekt of is niet geladen; download het volledige pack. |
| Geflikker of dubbele gebouwen | Twee kaarten bewerken dezelfde plek, of het oorspronkelijke gebouw staat er nog: verwijder er één, of de conflicterende IPL. |
| Interieur donker of leeg | Het gameinterieur heeft zijn IPL of entity sets nodig: laad ze met bob74_ipl of `RequestIpl`. |
| Texturen wazig of ontbrekend bij de kaart | Te grote texturen: zie [Streaming en assetlimieten](streaming.md). |
| Kaart van een recente update ontbreekt | De [gamebuild](../basics/sv-enforcegamebuild.md) is te laag. |

## Volgende stappen

- [Assettools](asset-tools.md) om kaarten te bewerken of te maken (CodeWalker, Blender met Sollumz).

<small>Bronnen: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Geraadpleegd op 2026-12-13.</small>
