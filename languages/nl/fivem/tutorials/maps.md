---
title: "Kaarten en MLO's toevoegen"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 7
permalink: "/nl/fivem/tutorials/maps.html"
description: "Maps change the world: new buildings, props, roads, or MLOs (custom interiors you can walk into). Like vehicles, they are resources with a stream folder."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kaarten en MLO's toevoegen

Maps change the world: new buildings, props, roads, or **MLOs** (custom interiors you can walk into). Like vehicles, they are resources with a `stream` folder.

## The files

| File | Role |
|---|---|
| `.ymap` | Placement: which objects go where, entities, LOD distances, timecycle zones |
| `.ytyp` | Archetypes: definitions of the objects, and of the interior (rooms, portals) for an MLO |
| `.ydr` / `.ydd` / `.yft` | Models |
| `.ytd` | Textures |
| `.ybn` | Collisions (without them you fall through the floor) |
| `.ymf` (optional) | Manifest of map dependencies, usually `_manifest.ymf` |

{: .note }
**Opmerking:** FiveM also reads `.ymap` and `.ytyp` files saved as raw XML, as long as the file is named `name.ymap` (no `.xml` at the end). The game's parser reads them, so behaviour can differ slightly from CodeWalker.

## 1. Build the resource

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

Most maps need nothing more: `.ytyp` files in `stream/` are loaded automatically. Some packs ask for an explicit line such as `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: follow the author's manifest.

## 2. Start it

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Map resources only need to start; players must reconnect to see changes made while they were on the server.

## 3. IPLs and interiors of the game

Many interiors of GTA V (apartments, offices, bunkers, nightclubs, North Yankton…) are not loaded by default. They are **IPLs**, loaded with `RequestIpl` (list and loader code in our [IPL pages](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) loads the missing parts of the map and lets you style many story-mode and Online interiors from your own resources:

1. Download the latest release and copy the `bob74_ipl` folder into `resources/`.
2. Add `ensure bob74_ipl` to `server.cfg`, before the maps that change the same places.

{: .warning }
**Let op:** A custom MLO placed where a game interior or an IPL already stands gives holes, flickering or doubled walls. Read the MLO's README: it often says which IPL to disable (with `RemoveIpl`) or which bob74_ipl option to turn off.

## 4. Check in game

1. Go to the place (`/tp x y z` with your admin tools, or a waypoint).
2. Walk in: walls should be solid and lights and sounds coherent.
3. Watch F8 for streaming warnings.

## Troubleshooting

| Problem | Fix |
|---|---|
| Map not visible | Resource not started, files outside `stream/`, or `this_is_a_map` missing for a map that needs it. |
| You fall through the floor | Collision `.ybn` missing or not loaded; download the full pack. |
| Flickering or doubled buildings | Two maps edit the same place, or the original building is still there: remove one, or the conflicting IPL. |
| Interior dark or empty | The game interior needs its IPL or entity sets: load them with bob74_ipl or `RequestIpl`. |
| Textures blurry or missing near the map | Oversized textures: see [Streaming and asset limits](streaming.md). |
| Map of a recent update is missing | The [game build](../basics/sv-enforcegamebuild.md) is too low. |

## Next steps

- [Asset tools](asset-tools.md) to edit or create maps (CodeWalker, Blender with Sollumz).

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Geraadpleegd op 2026-12-13.</small>
