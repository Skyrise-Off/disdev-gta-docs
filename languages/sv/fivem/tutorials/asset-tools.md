---
title: "Verktyg för assets"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 10
permalink: "/sv/fivem/tutorials/asset-tools.html"
description: "Programmen som communityn använder för att öppna, redigera och skapa GTA V-assets, och vad var och en är till för. Fler länkar finns i Utvecklarverktyg."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Verktyg för assets

Programmen som communityn använder för att öppna, redigera och skapa GTA V-assets, och vad var och en är till för. Fler länkar finns i [Utvecklarverktyg](../tools.md).

| Verktyg | Använd det till | Pris, licens |
|---|---|---|
| **CodeWalker** | Utforska spelfilerna (RPF Explorer), visa och redigera kartan i 3D, placera props, redigera `.ymap`/`.ytyp`, visa och redigera texturer, exportera och importera XML | Gratis, öppen källkod (GitHub); releaser och nametables på dess Discord |
| **OpenIV** | Bläddra i och extrahera spelarkiv, visa modeller och texturer, redigera `.ytd` och meta-filer | Gratis nedladdning, sluten källkod; senaste release 4.1 (januari 2022) |
| **Blender + Sollumz** | Skapa eller ändra modeller (fordon, props, MLO:er, kläder), kollisioner och LOD:er, och exportera dem i GTA-format | Båda gratis; Blender är GPL, Sollumz är ett tillägg till Blender med öppen källkod (GitHub) |
| **Alchemist** (Cfx) | Konvertera Legacy-assets för FiveM för GTAV Enhanced, och rätta ("refine") gamla Legacy-assets | Gratis, Windows 11, från Cfx Portal |
| **Catalyst** (Cfx) | Skapa partikeleffekter (`.ypt`) som nodgrafer med liveförhandsvisning, för Legacy och Enhanced | Från Cfx |
| **Klädverktyg** (grzyClothTool, durty-cloth-tool) | Bygga tilläggspaket med kläder och deras `.ymt` | Communityverktyg; läs varje licens |

## Ställ in en arbetsmiljö (Cfx assets manual, del 1)

1. **CodeWalker:** ladda ner den senaste releasen från dess Discord (`#releases`), packa upp den, starta *CodeWalker RPF Explorer*, peka ut din GTA V-mapp och slå på *Options → Start in Edit Mode*. Ladda ner den uppdaterade `nametables.rpf` som den länkar till, så att assetnamn kan slås upp.
2. **Blender:** installera den aktuella versionen från [blender.org](https://www.blender.org/download/).
3. **Sollumz:** ladda ner `Sollumz.zip` från [releaserna](https://github.com/Sollumz/Sollumz/releases), och gå sedan i Blender till *Edit → Preferences → Get Extensions → Install from Disk*. Acceptera det valfria native-biblioteket när du blir tillfrågad: det möjliggör direkt binär import och export.

{: .warning }
**Varning:** Arbeta på kopior. Redigera aldrig RPF-arkiven i den GTA V-installation som du spelar FiveM med: FiveM streamar dina ändringar från resources, och en modifierad spelinstallation kan gå sönder eller flaggas. Exportera det du behöver, redigera det och lägg resultatet i en resources `stream/`-mapp.

{: .note }
**Obs:** OpenIV och CodeWalker läser spelfilerna åt dig; assets du extraherar tillhör fortfarande Rockstar Games. Dela dina egna skapelser, inte spelets filer.

## Vilket verktyg till vilket jobb

| Jobb | Verktyg |
|---|---|
| Hitta en props namn och position | CodeWalker (världsvy, markering) |
| Krympa en för stor textur | Textureditorn i CodeWalker eller OpenIV (se [Streaming och assetgränser](streaming.md)) |
| Flytta eller lägga till objekt på kartan | CodeWalker (ymap-redigering), spara sedan `.ymap` i en resource |
| Bygga en MLO eller en ny modell | Blender + Sollumz, sedan CodeWalker för att placera den |
| Göra ett klädpaket | Blender + Sollumz för modellerna, ett klädverktyg för paketet |
| Köra Legacy-assets på Enhanced | Alchemist |

## Nästa steg

- [Lägg till kartor och MLO:er](maps.md), [Lägg till fordon](vehicles.md), [Lägg till kläder](clothing.md).

<small>Källor: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Hämtad 2026-12-13.</small>
