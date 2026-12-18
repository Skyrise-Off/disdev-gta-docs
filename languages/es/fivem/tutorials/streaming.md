---
title: "Streaming y límites de los assets"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 9
permalink: "/es/fivem/tutorials/streaming.html"
description: "\"Streaming\" es la forma en que FiveM envía a los jugadores archivos personalizados del juego (modelos, texturas, mapas, colisiones) y los carga como si…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming y límites de los assets

"Streaming" es la forma en que FiveM envía a los jugadores archivos personalizados del juego (modelos, texturas, mapas, colisiones) y los carga como si fueran del propio juego. Es sencillo de usar, pero los assets pesados son la primera causa de coches invisibles, texturas ausentes y descargas largas.

## Cómo funciona la carpeta stream

- Cada archivo dentro de la carpeta `stream/` de un recurso (subcarpetas incluidas) se envía a los clientes y se registra en el juego. No hace falta ninguna línea en el manifiesto.
- En FiveM para GTAV Enhanced, una carpeta `stream_enhanced/` se carga **en lugar de** `stream/` cuando existe. Un mismo recurso puede incluir ambas para admitir Legacy y Enhanced.
- Los archivos se emparejan **por nombre**. Dos recursos que cargan `police.yft` se pelean: gana el que arranca el último. Un archivo con el mismo nombre que uno del juego lo reemplaza.
- Los archivos de datos (`.meta`) no se cargan en streaming: decláralos con `files` y `data_file` (ver [Añadir vehículos](vehicles.md)).

| Extensión | Contenido |
|---|---|
| `.yft` | Modelo de fragmento (vehículos, objetos rompibles) |
| `.ydr` | Modelo drawable (props) |
| `.ydd` | Diccionario de drawables (ropa, partes de ped) |
| `.ytd` | Diccionario de texturas |
| `.ybn` | Colisión |
| `.ymap` / `.ytyp` | Colocación en el mapa / archetypes |
| `.ymt` | Datos de variación de ped (ropa) |
| `.ypt` | Efectos de partículas |

## 1. Vigila los avisos de tamaño

Cuando un recurso arranca, la consola del servidor comprueba cada asset en streaming. Por encima de cierto tamaño muestra un aviso como:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Atención:** Trata cada aviso como un fallo. El objetivo de la comunidad es **menos de 16 MiB de memoria física por asset**; los avisos se hacen más insistentes por encima de 32 y 48 MiB. Esos umbrales salen de pruebas de la comunidad, no de una tabla oficial de Cfx.

## 2. Optimiza las texturas

Las texturas (`.ytd`) casi siempre son el problema: una sola textura de 4096×4096 pesa más que un coche entero bien hecho.

1. Abre el `.ytd` en un editor de texturas ([Herramientas de assets](asset-tools.md): CodeWalker u OpenIV) y exporta las texturas.
2. Reduce las grandes: de 4096 a 2048 o 1024 es invisible en el juego para la mayoría de las superficies. Mantén los tamaños como potencias de dos (512, 1024, 2048).
3. Guarda en formatos DXT comprimidos: DXT1 (BC1) sin transparencia, DXT5 (BC3) con transparencia. Los formatos sin comprimir (A8R8G8B8) son de cuatro a ocho veces más grandes.
4. Genera mipmaps, o la textura parpadea a distancia y cuesta más memoria.
5. Vuelve a importar en el `.ytd` y comprueba la consola otra vez.

{: .tip }
**Consejo:** Arregla el pack de origen una vez en lugar de cada servidor: si vendes o compartes assets, entrégalos ya por debajo de 16 MiB.

## 3. Mantén las descargas en un tamaño razonable

- Cada jugador descarga todo lo que cargas en streaming la primera vez que entra, y otra vez tras cada cambio. Quita lo que no uses.
- Agrupa muchos archivos pequeños en unos pocos recursos en lugar de cientos de recursos diminutos.
- Los jugadores con poca memoria pueden bajar `str_maxVehicleTextureRes` (consola del cliente, por defecto `1024`) para limitar las texturas de los vehículos, a costa de calidad.

## 4. Legacy y Enhanced

Los assets hechos para GTA V Legacy (Gen8) deben convertirse para FiveM para GTAV Enhanced (Gen9). **Alchemist** de Cfx (Windows 11, desde el [Cfx Portal](https://portal.cfx.re/)) convierte una carpeta de assets Legacy y también puede limpiar ("refinar") assets Legacy hechos con herramientas antiguas. Pon los archivos convertidos en `stream_enhanced/`.

## Resolución de problemas

| Problema | Solución |
|---|---|
| Coche o prop invisible, o solo con poco detalle | Asset demasiado grande: reduce sus texturas. |
| Las texturas aparecen y desaparecen al conducir | Demasiada memoria en streaming alrededor del jugador: optimiza primero los `.ytd` más grandes. |
| Se muestran dos modelos distintos con el mismo nombre | Dos recursos cargan un archivo con el mismo nombre: renombra o quita uno. |
| Los cambios no se ven | `refresh`, reinicia el recurso y vuelve a conectarte (los clientes guardan en caché los archivos en streaming). |
| El asset funciona en Legacy, no en Enhanced | No está convertido: pásalo por Alchemist y usa `stream_enhanced/`. |

## Siguientes pasos

- [Herramientas de assets](asset-tools.md).

<small>Fuentes: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Consultado el 2026-12-13.</small>
