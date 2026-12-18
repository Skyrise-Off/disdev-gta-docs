---
title: "Añadir mapas y MLO"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 7
permalink: "/es/fivem/tutorials/maps.html"
description: "Los mapas cambian el mundo: edificios nuevos, props, carreteras o MLO (interiores personalizados a los que puedes entrar). Igual que los vehículos, son…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Añadir mapas y MLO

Los mapas cambian el mundo: edificios nuevos, props, carreteras o **MLO** (interiores personalizados a los que puedes entrar). Igual que los vehículos, son recursos con una carpeta `stream`.

## Los archivos

| Archivo | Función |
|---|---|
| `.ymap` | Colocación: qué objetos van dónde, entidades, distancias de LOD, zonas de timecycle |
| `.ytyp` | Archetypes: definiciones de los objetos y del interior (salas, portales) en un MLO |
| `.ydr` / `.ydd` / `.yft` | Modelos |
| `.ytd` | Texturas |
| `.ybn` | Colisiones (sin ellas atraviesas el suelo) |
| `.ymf` (opcional) | Manifiesto de dependencias del mapa, normalmente `_manifest.ymf` |

{: .note }
**Nota:** FiveM también lee archivos `.ymap` y `.ytyp` guardados como XML sin procesar, siempre que el archivo se llame `name.ymap` (sin `.xml` al final). El analizador del juego los lee, así que el comportamiento puede diferir ligeramente del de CodeWalker.

## 1. Crea el recurso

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

La mayoría de los mapas no necesitan nada más: los archivos `.ytyp` de `stream/` se cargan automáticamente. Algunos packs piden una línea explícita como `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: sigue el manifiesto del autor.

## 2. Arráncalo

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Los recursos de mapa solo necesitan arrancar; los jugadores deben volver a conectarse para ver los cambios hechos mientras estaban en el servidor.

## 3. IPL e interiores del juego

Muchos interiores de GTA V (apartamentos, oficinas, búnkeres, discotecas, North Yankton…) no se cargan por defecto. Son **IPL**, que se cargan con `RequestIpl` (lista y código del cargador en nuestras [páginas de IPL](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) carga las partes que faltan del mapa y te permite dar estilo a muchos interiores del modo historia y de Online desde tus propios recursos:

1. Descarga la última release y copia la carpeta `bob74_ipl` en `resources/`.
2. Añade `ensure bob74_ipl` a `server.cfg`, antes de los mapas que cambian los mismos lugares.

{: .warning }
**Atención:** Un MLO personalizado colocado donde ya hay un interior del juego o un IPL provoca agujeros, parpadeos o paredes dobles. Lee el README del MLO: a menudo dice qué IPL desactivar (con `RemoveIpl`) o qué opción de bob74_ipl apagar.

## 4. Comprueba en el juego

1. Ve al lugar (`/tp x y z` con tus herramientas de administración, o un punto de ruta).
2. Entra: las paredes deben ser sólidas y las luces y los sonidos coherentes.
3. Vigila F8 por si hay avisos de streaming.

## Resolución de problemas

| Problema | Solución |
|---|---|
| El mapa no se ve | El recurso no está arrancado, los archivos están fuera de `stream/`, o falta `this_is_a_map` en un mapa que lo necesita. |
| Atraviesas el suelo | Falta la colisión `.ybn` o no está cargada; descarga el pack completo. |
| Parpadeos o edificios dobles | Dos mapas editan el mismo lugar, o el edificio original sigue ahí: quita uno, o el IPL en conflicto. |
| Interior oscuro o vacío | El interior del juego necesita su IPL o sus entity sets: cárgalos con bob74_ipl o `RequestIpl`. |
| Texturas borrosas o ausentes cerca del mapa | Texturas demasiado grandes: ver [Streaming y límites de assets](streaming.md). |
| Falta el mapa de una actualización reciente | La [build del juego](../basics/sv-enforcegamebuild.md) es demasiado baja. |

## Siguientes pasos

- [Herramientas de assets](asset-tools.md) para editar o crear mapas (CodeWalker, Blender con Sollumz).

<small>Fuentes: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Consultado el 2026-12-13.</small>
