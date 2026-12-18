---
title: "Herramientas para assets"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 10
permalink: "/es/fivem/tutorials/asset-tools.html"
description: "The programs the community uses to open, edit and create GTA V assets, and what each one is for. More links in Developer tools."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Herramientas para assets

The programs the community uses to open, edit and create GTA V assets, and what each one is for. More links in [Developer tools](../tools.md).

| Tool | Use it for | Price, licence |
|---|---|---|
| **CodeWalker** | Explore the game files (RPF Explorer), view and edit the map in 3D, place props, edit `.ymap`/`.ytyp`, view and edit textures, export and import XML | Free, open source (GitHub); releases and nametables on its Discord |
| **OpenIV** | Browse and extract game archives, view models and textures, edit `.ytd` and meta files | Free download, closed source; last release 4.1 (January 2022) |
| **Blender + Sollumz** | Create or modify models (vehicles, props, MLOs, clothing), collisions and LODs, and export them in GTA formats | Both free; Blender GPL, Sollumz is an open-source Blender add-on (GitHub) |
| **Alchemist** (Cfx) | Convert Legacy assets for FiveM for GTAV Enhanced, and fix ("refine") old Legacy assets | Free, Windows 11, from the Cfx Portal |
| **Catalyst** (Cfx) | Create particle effects (`.ypt`) as node graphs with a live preview, for Legacy and Enhanced | From Cfx |
| **Cloth tools** (grzyClothTool, durty-cloth-tool) | Build add-on clothing packs and their `.ymt` | Community tools; read each licence |

## Set up a workspace (Cfx assets manual, part 1)

1. **CodeWalker:** download the latest release from its Discord (`#releases`), extract it, start *CodeWalker RPF Explorer*, point it to your GTA V folder, and enable *Options → Start in Edit Mode*. Download the updated `nametables.rpf` it links, so asset names resolve.
2. **Blender:** install the current release from [blender.org](https://www.blender.org/download/).
3. **Sollumz:** download `Sollumz.zip` from the [releases](https://github.com/Sollumz/Sollumz/releases), then in Blender *Edit → Preferences → Get Extensions → Install from Disk*. Accept the optional native library when asked: it enables direct binary import and export.

{: .warning }
**Atención:** Work on copies. Never edit the RPF archives of the GTA V installation you play FiveM with: FiveM streams your changes from resources, and a modified game install can break or get flagged. Export what you need, edit it, and put the result in a resource's `stream/` folder.

{: .note }
**Nota:** OpenIV and CodeWalker read the game files for you; the assets you extract still belong to Rockstar Games. Share your own creations, not the game's files.

## Which tool for which job

| Job | Tool |
|---|---|
| Find a prop's name and position | CodeWalker (world view, selection) |
| Shrink an oversized texture | CodeWalker or OpenIV texture editor (see [Streaming and asset limits](streaming.md)) |
| Move or add objects on the map | CodeWalker (ymap edit), then save the `.ymap` into a resource |
| Build an MLO or a new model | Blender + Sollumz, then CodeWalker to place it |
| Make a clothing pack | Blender + Sollumz for the models, a cloth tool for the pack |
| Run Legacy assets on Enhanced | Alchemist |

## Next steps

- [Add maps and MLOs](maps.md), [Add vehicles](vehicles.md), [Add clothing](clothing.md).

<small>Las descripciones técnicas están en inglés.</small>

<small>Fuentes: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Consultado el 2026-12-13.</small>
