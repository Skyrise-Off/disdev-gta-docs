---
title: "Herramientas para assets"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 10
permalink: "/es/fivem/tutorials/asset-tools.html"
description: "Los programas que usa la comunidad para abrir, editar y crear assets de GTA V, y para qué sirve cada uno. Más enlaces en Herramientas para desarrolladores."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Herramientas para assets

Los programas que usa la comunidad para abrir, editar y crear assets de GTA V, y para qué sirve cada uno. Más enlaces en [Herramientas para desarrolladores](../tools.md).

| Herramienta | Úsala para | Precio, licencia |
|---|---|---|
| **CodeWalker** | Explorar los archivos del juego (RPF Explorer), ver y editar el mapa en 3D, colocar props, editar `.ymap`/`.ytyp`, ver y editar texturas, exportar e importar XML | Gratuita, de código abierto (GitHub); versiones y nametables en su Discord |
| **OpenIV** | Navegar y extraer los archivos del juego, ver modelos y texturas, editar `.ytd` y archivos meta | Descarga gratuita, código cerrado; última versión 4.1 (enero de 2022) |
| **Blender + Sollumz** | Crear o modificar modelos (vehículos, props, MLO, ropa), colisiones y LOD, y exportarlos en los formatos de GTA | Ambas gratuitas; Blender es GPL, Sollumz es un complemento de código abierto para Blender (GitHub) |
| **Alchemist** (Cfx) | Convertir assets Legacy para FiveM para GTAV Enhanced, y arreglar ("refinar") assets Legacy antiguos | Gratuita, Windows 11, desde el Cfx Portal |
| **Catalyst** (Cfx) | Crear efectos de partículas (`.ypt`) como grafos de nodos con vista previa en directo, para Legacy y Enhanced | De Cfx |
| **Herramientas de ropa** (grzyClothTool, durty-cloth-tool) | Crear packs de ropa add-on y sus `.ymt` | Herramientas de la comunidad; lee la licencia de cada una |

## Prepara un espacio de trabajo (manual de assets de Cfx, parte 1)

1. **CodeWalker:** descarga la última versión desde su Discord (`#releases`), extráela, abre *CodeWalker RPF Explorer*, indícale tu carpeta de GTA V y activa *Options → Start in Edit Mode*. Descarga el `nametables.rpf` actualizado que enlaza, para que se resuelvan los nombres de los assets.
2. **Blender:** instala la versión actual desde [blender.org](https://www.blender.org/download/).
3. **Sollumz:** descarga `Sollumz.zip` desde las [releases](https://github.com/Sollumz/Sollumz/releases) y, en Blender, ve a *Edit → Preferences → Get Extensions → Install from Disk*. Acepta la biblioteca nativa opcional cuando te la pida: permite importar y exportar en binario directamente.

{: .warning }
**Atención:** Trabaja con copias. Nunca edites los archivos RPF de la instalación de GTA V con la que juegas a FiveM: FiveM carga tus cambios en streaming desde los recursos, y una instalación del juego modificada puede fallar o ser marcada. Exporta lo que necesites, edítalo y pon el resultado en la carpeta `stream/` de un recurso.

{: .note }
**Nota:** OpenIV y CodeWalker leen por ti los archivos del juego; los assets que extraes siguen siendo de Rockstar Games. Comparte tus propias creaciones, no los archivos del juego.

## Qué herramienta para cada tarea

| Tarea | Herramienta |
|---|---|
| Encontrar el nombre y la posición de un prop | CodeWalker (vista del mundo, selección) |
| Reducir una textura demasiado grande | CodeWalker o el editor de texturas de OpenIV (ver [Streaming y límites de assets](streaming.md)) |
| Mover o añadir objetos en el mapa | CodeWalker (edición de ymap), y luego guardar el `.ymap` en un recurso |
| Crear un MLO o un modelo nuevo | Blender + Sollumz, y luego CodeWalker para colocarlo |
| Hacer un pack de ropa | Blender + Sollumz para los modelos, una herramienta de ropa para el pack |
| Ejecutar assets Legacy en Enhanced | Alchemist |

## Siguientes pasos

- [Añadir mapas y MLO](maps.md), [Añadir vehículos](vehicles.md), [Añadir ropa](clothing.md).

<small>Fuentes: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Consultado el 2026-12-13.</small>
