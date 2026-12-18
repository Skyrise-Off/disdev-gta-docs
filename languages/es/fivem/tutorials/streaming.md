---
title: "Streaming y límites de los assets"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 9
permalink: "/es/fivem/tutorials/streaming.html"
description: "\"Streaming\" is how FiveM sends custom game files (models, textures, maps, collisions) to players and loads them like the game's own. It is simple to use,…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming y límites de los assets

"Streaming" is how FiveM sends custom game files (models, textures, maps, collisions) to players and loads them like the game's own. It is simple to use, but heavy assets are the first cause of invisible cars, missing textures and long downloads.

## How the stream folder works

- Every file inside a resource's `stream/` folder (subfolders included) is sent to clients and registered with the game. No manifest line is needed.
- On FiveM for GTAV Enhanced, a `stream_enhanced/` folder is loaded **instead of** `stream/` when it exists. One resource can ship both to support Legacy and Enhanced.
- Files are matched **by name**. Two resources streaming `police.yft` fight: the one started last wins. A file named like a game file replaces it.
- Data files (`.meta`) are not streamed: declare them with `files` and `data_file` (see [Add vehicles](vehicles.md)).

| Extension | Content |
|---|---|
| `.yft` | Fragment model (vehicles, breakable objects) |
| `.ydr` | Drawable model (props) |
| `.ydd` | Drawable dictionary (clothing, ped parts) |
| `.ytd` | Texture dictionary |
| `.ybn` | Collision |
| `.ymap` / `.ytyp` | Map placement / archetypes |
| `.ymt` | Ped variation data (clothing) |
| `.ypt` | Particle effects |

## 1. Watch the size warnings

When a resource starts, the server console checks each streamed asset. Above a size it prints a warning such as:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Atención:** Treat every warning as a bug. The community target is **under 16 MiB of physical memory per asset**; warnings grow louder above 32 and 48 MiB. Those thresholds come from community testing, not from an official Cfx table.

## 2. Optimise textures

Textures (`.ytd`) are almost always the problem: a single 4096×4096 texture weighs more than an entire well-made car.

1. Open the `.ytd` in a texture editor ([Asset tools](asset-tools.md): CodeWalker or OpenIV) and export the textures.
2. Downscale the big ones: 4096 → 2048 or 1024 is invisible in game for most surfaces. Keep sizes as powers of two (512, 1024, 2048).
3. Save in compressed DXT formats: DXT1 (BC1) without transparency, DXT5 (BC3) with transparency. Uncompressed formats (A8R8G8B8) are four to eight times bigger.
4. Generate mipmaps, or the texture flickers at a distance and costs more memory.
5. Re-import into the `.ytd` and check the console again.

{: .tip }
**Consejo:** Fix the source pack once rather than every server: if you sell or share assets, ship them already under 16 MiB.

## 3. Keep downloads reasonable

- Every player downloads everything you stream when they first join, and again after each change. Remove what you do not use.
- Group many small files in a few resources rather than hundreds of tiny ones.
- Players with little memory can lower `str_maxVehicleTextureRes` (client console, default `1024`) to limit vehicle textures, at the cost of quality.

## 4. Legacy and Enhanced

Assets made for GTA V Legacy (Gen8) must be converted for FiveM for GTAV Enhanced (Gen9). Cfx's **Alchemist** (Windows 11, from the [Cfx Portal](https://portal.cfx.re/)) converts a folder of Legacy assets and can also clean up ("refine") Legacy assets made with old tools. Put the converted files in `stream_enhanced/`.

## Troubleshooting

| Problem | Fix |
|---|---|
| Car or prop invisible, or low detail only | Oversized asset: shrink its textures. |
| Textures pop in and out while driving | Too much streamed memory around the player: optimise the biggest `.ytd` files first. |
| Two different models show for the same name | Two resources stream a file with the same name: rename or remove one. |
| Changes not visible | `refresh`, restart the resource, and reconnect (clients cache streamed files). |
| Asset works on Legacy, not on Enhanced | Not converted: run it through Alchemist and use `stream_enhanced/`. |

## Next steps

- [Asset tools](asset-tools.md).

<small>Las descripciones técnicas están en inglés.</small>

<small>Fuentes: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Consultado el 2026-12-13.</small>
