---
title: "Nástroje pro assety"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 10
permalink: "/cs/fivem/tutorials/asset-tools.html"
description: "Programy, které komunita používá k otevírání, úpravám a tvorbě assetů GTA V, a k čemu který slouží. Další odkazy v Nástrojích pro vývojáře."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Nástroje pro assety

Programy, které komunita používá k otevírání, úpravám a tvorbě assetů GTA V, a k čemu který slouží. Další odkazy v [Nástrojích pro vývojáře](../tools.md).

| Nástroj | K čemu ho použít | Cena, licence |
|---|---|---|
| **CodeWalker** | Prozkoumat herní soubory (RPF Explorer), prohlížet a upravovat mapu ve 3D, umisťovat propy, upravovat `.ymap`/`.ytyp`, prohlížet a upravovat textury, exportovat a importovat XML | Zdarma, open source (GitHub); vydání a nametables na jeho Discordu |
| **OpenIV** | Procházet a rozbalovat herní archivy, prohlížet modely a textury, upravovat `.ytd` a meta soubory | Zdarma ke stažení, uzavřený zdroj; poslední vydání 4.1 (leden 2022) |
| **Blender + Sollumz** | Vytvářet nebo upravovat modely (vozidla, propy, MLO, oblečení), kolize a LOD a exportovat je ve formátech GTA | Oba zdarma; Blender GPL, Sollumz je open source doplněk Blenderu (GitHub) |
| **Alchemist** (Cfx) | Převádět assety Legacy pro FiveM for GTAV Enhanced a opravovat („refine“) staré assety Legacy | Zdarma, Windows 11, z Cfx Portalu |
| **Catalyst** (Cfx) | Vytvářet částicové efekty (`.ypt`) jako grafy uzlů s živým náhledem, pro Legacy i Enhanced | Od Cfx |
| **Nástroje na oblečení** (grzyClothTool, durty-cloth-tool) | Sestavovat add-on balíčky oblečení a jejich `.ymt` | Komunitní nástroje; přečti si licenci každého |

## Příprava pracovního prostoru (příručka assetů Cfx, část 1)

1. **CodeWalker:** stáhni nejnovější vydání z jeho Discordu (`#releases`), rozbal ho, spusť *CodeWalker RPF Explorer*, nasměruj ho na svou složku GTA V a zapni *Options → Start in Edit Mode*. Stáhni aktualizovaný `nametables.rpf`, na který odkazuje, aby se názvy assetů rozpoznaly.
2. **Blender:** nainstaluj aktuální vydání z [blender.org](https://www.blender.org/download/).
3. **Sollumz:** stáhni `Sollumz.zip` z [vydání](https://github.com/Sollumz/Sollumz/releases), pak v Blenderu *Edit → Preferences → Get Extensions → Install from Disk*. Když se zeptá, přijmi volitelnou nativní knihovnu: umožňuje přímý binární import a export.

{: .warning }
**Pozor:** Pracuj na kopiích. Nikdy neupravuj archivy RPF instalace GTA V, se kterou hraješ FiveM: FiveM streamuje tvé změny z resourců a upravená instalace hry se může rozbít nebo být označena. Exportuj, co potřebuješ, uprav to a výsledek dej do složky `stream/` resourcu.

{: .note }
**Poznámka:** OpenIV a CodeWalker čtou herní soubory za tebe; assety, které vytáhneš, stále patří Rockstar Games. Sdílej vlastní výtvory, ne soubory hry.

## Který nástroj na kterou práci

| Práce | Nástroj |
|---|---|
| Najít název a pozici propu | CodeWalker (pohled na svět, výběr) |
| Zmenšit příliš velkou texturu | Editor textur CodeWalker nebo OpenIV (viz [Streamování a limity assetů](streaming.md)) |
| Přesunout nebo přidat objekty na mapě | CodeWalker (úprava ymap), pak uložit `.ymap` do resourcu |
| Sestavit MLO nebo nový model | Blender + Sollumz, pak CodeWalker k umístění |
| Vytvořit balíček oblečení | Blender + Sollumz pro modely, nástroj na oblečení pro balíček |
| Provozovat assety Legacy na Enhanced | Alchemist |

## Další kroky

- [Přidej mapy a MLO](maps.md), [Přidej vozidla](vehicles.md), [Přidej oblečení](clothing.md).

<small>Zdroje: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Navštíveno 2026-12-13.</small>
