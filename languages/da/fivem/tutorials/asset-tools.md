---
title: "Værktøjer til assets"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 10
permalink: "/da/fivem/tutorials/asset-tools.html"
description: "De programmer, fællesskabet bruger til at åbne, redigere og oprette GTA V-assets, og hvad hvert af dem er til. Flere links i Udviklerværktøjer."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Værktøjer til assets

De programmer, fællesskabet bruger til at åbne, redigere og oprette GTA V-assets, og hvad hvert af dem er til. Flere links i [Udviklerværktøjer](../tools.md).

| Værktøj | Brug det til | Pris, licens |
|---|---|---|
| **CodeWalker** | Udforske spilfilerne (RPF Explorer), se og redigere kortet i 3D, placere props, redigere `.ymap`/`.ytyp`, se og redigere teksturer, eksportere og importere XML | Gratis, open source (GitHub); releases og nametables på dets Discord |
| **OpenIV** | Gennemse og udpakke spilarkiver, se modeller og teksturer, redigere `.ytd` og meta-filer | Gratis download, lukket kildekode; seneste release 4.1 (januar 2022) |
| **Blender + Sollumz** | Oprette eller ændre modeller (køretøjer, props, MLO'er, tøj), kollisioner og LOD'er og eksportere dem i GTA-formater | Begge gratis; Blender er GPL, Sollumz er et open source-tilføjelsesprogram til Blender (GitHub) |
| **Alchemist** (Cfx) | Konvertere Legacy-assets til FiveM for GTAV Enhanced og rette ("refine") gamle Legacy-assets | Gratis, Windows 11, fra Cfx Portal |
| **Catalyst** (Cfx) | Oprette partikeleffekter (`.ypt`) som nodegrafer med live-forhåndsvisning, til Legacy og Enhanced | Fra Cfx |
| **Tøjværktøjer** (grzyClothTool, durty-cloth-tool) | Bygge pakker med tilføjet tøj og deres `.ymt` | Fællesskabsværktøjer; læs hver licens |

## Opsæt et arbejdsområde (Cfx' assets-manual, del 1)

1. **CodeWalker:** download den seneste release fra dets Discord (`#releases`), udpak den, start *CodeWalker RPF Explorer*, peg på din GTA V-mappe, og aktivér *Options → Start in Edit Mode*. Download den opdaterede `nametables.rpf`, den linker til, så assetnavne kan slås op.
2. **Blender:** installér den aktuelle release fra [blender.org](https://www.blender.org/download/).
3. **Sollumz:** download `Sollumz.zip` fra [releases](https://github.com/Sollumz/Sollumz/releases), og vælg derefter i Blender *Edit → Preferences → Get Extensions → Install from Disk*. Accepter det valgfrie native bibliotek, når du bliver spurgt: det muliggør direkte binær import og eksport.

{: .warning }
**Advarsel:** Arbejd på kopier. Rediger aldrig RPF-arkiverne i den GTA V-installation, du spiller FiveM med: FiveM streamer dine ændringer fra resources, og en modificeret spilinstallation kan gå i stykker eller blive markeret. Eksportér det, du har brug for, rediger det, og læg resultatet i en resources `stream/`-mappe.

{: .note }
**Bemærk:** OpenIV og CodeWalker læser spilfilerne for dig; de assets, du udpakker, tilhører stadig Rockstar Games. Del dine egne værker, ikke spillets filer.

## Hvilket værktøj til hvilket job

| Job | Værktøj |
|---|---|
| Finde en props navn og position | CodeWalker (verdensvisning, markering) |
| Formindske en for stor tekstur | CodeWalker eller OpenIV's teksturredigerer (se [Streaming og assetgrænser](streaming.md)) |
| Flytte eller tilføje objekter på kortet | CodeWalker (ymap-redigering), og gem derefter `.ymap` i en resource |
| Bygge en MLO eller en ny model | Blender + Sollumz, derefter CodeWalker til at placere den |
| Lave en tøjpakke | Blender + Sollumz til modellerne, et tøjværktøj til pakken |
| Køre Legacy-assets på Enhanced | Alchemist |

## Næste skridt

- [Tilføj kort og MLO'er](maps.md), [Tilføj køretøjer](vehicles.md), [Tilføj tøj](clothing.md).

<small>Kilder: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Set den 2026-12-13.</small>
