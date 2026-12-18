---
title: "Añadir ropa"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 8
permalink: "/es/fivem/tutorials/clothing.html"
description: "La ropa add-on añade piezas nuevas a los personajes multijugador (mp_m_freemode_01 para hombres, mp_f_freemode_01 para mujeres) sin reemplazar la ropa…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Añadir ropa

La ropa add-on añade piezas nuevas a los personajes multijugador (`mp_m_freemode_01` para hombres, `mp_f_freemode_01` para mujeres) sin reemplazar la ropa propia del juego. Los packs de uniformes (a menudo llamados packs tipo EUP) funcionan así.

{: .warning }
**Atención:** Usa solo packs que tengas derecho a usar. Muchos packs de uniformes están bajo los términos de sus autores; no cargues en streaming contenido sacado de packs de pago o filtrados.

## Cómo se nombra un pack add-on

Cada pack tiene un **nombre de colección**, por ejemplo `mp_m_freemode_01_mypack`. Todos los archivos del pack empiezan por él:

| Archivo | Función |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Lista de los drawables y texturas del pack para el modelo masculino |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 del componente `jbib` (partes de arriba) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Textura `a` de ese drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Un prop (sombreros: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (opcional) | Datos de tienda (`SHOP_PED_APPAREL_META_FILE`) |

El mismo conjunto existe con `mp_f_freemode_01` para el modelo femenino. Todos los nombres van en minúsculas.

## 1. Crea el recurso

Herramientas como grzyClothTool o durty-cloth-tool generan todo el recurso a partir de tus modelos. Un resultado típico:

```text
resources/[clothing]/mypack/
├── fxmanifest.lua
├── stream/
│   ├── mp_m_freemode_01_mypack.ymt
│   ├── mp_f_freemode_01_mypack.ymt
│   ├── male/          ← subfolders are allowed in stream/
│   │   ├── mp_m_freemode_01_mypack^jbib_000_u.ydd
│   │   └── mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd
│   └── female/
│       └── …
└── mp_m_freemode_01_mypack.meta
```

```lua
fx_version 'cerulean'
game 'gta5'

files { 'mp_m_freemode_01_mypack.meta', 'mp_f_freemode_01_mypack.meta' }
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_m_freemode_01_mypack.meta'
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_f_freemode_01_mypack.meta'
```

{: .note }
**Nota:** Los archivos `.meta` solo hacen falta para los datos de tienda (nombres, precios y conjuntos que usan las tiendas del propio juego). Sin ellos, las piezas se cargan igualmente en streaming y se pueden elegir por índice.

## 2. Arráncalo

```cfg
ensure mypack
```

Arranca los packs de ropa antes del recurso de tu menú de ropa. Vuelve a conectarte para cargarlos.

## 3. Conoce los límites

| Límite | Valor (probado por la comunidad, varía con la build) |
|---|---|
| Drawables por componente, por `.ymt` | 128 (`000` a `127`); divide los conjuntos más grandes en varios packs |
| Texturas por drawable | 26 (`a` a `z`) |
| Archivos `.ymt` por género | unos 80 a 100 en total, incluido el juego; demasiados hacen que `SetPlayerModel` se cuelgue |
| Props en todo el juego, por género | unos 255 (juego y add-ons juntos) |

{: .tip }
**Consejo:** Une los packs pequeños en unos pocos más grandes con una herramienta de ropa: el número de archivos `.ymt` es el límite al que primero llegan los servidores.

## 4. Guarda la ropa de la forma correcta en los scripts

Cada actualización del juego añade colecciones oficiales **antes** de las personalizadas, así que el índice global de una pieza add-on cambia tras un cambio de [build](../basics/sv-enforcegamebuild.md). Guarda una pieza como **nombre de colección + índice local** con los natives de colecciones (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), y los conjuntos seguirán funcionando tras las actualizaciones.

## Resolución de problemas

| Problema | Solución |
|---|---|
| Las piezas no aparecen en el menú | El pack no está arrancado, los nombres no coinciden con el nombre de colección del `.ymt`, o el menú guarda en caché los recuentos antiguos: reinícialo. |
| Crash al cambiar el modelo del jugador | Demasiados archivos `.ymt` por género: une los packs. |
| Partes del cuerpo invisibles o agujeros | La pieza oculta piel que no debería, o una variante `_u`/`_r` equivocada; corrígelo en la herramienta de ropa. |
| Piezas equivocadas tras un cambio de build del juego | Los índices globales se desplazaron: usa el guardado basado en colecciones (paso 4). |
| Texturas borrosas o ausentes | `.ytd` demasiado grande: ver [Streaming y límites de assets](streaming.md). |

## Siguientes pasos

- [Streaming y límites de assets](streaming.md).

<small>Fuentes: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Consultado el 2026-12-13.</small>
