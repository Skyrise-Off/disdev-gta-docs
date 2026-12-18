---
title: "Conceptos"
parent: "Guía del desarrollador"
grand_parent: "Lugares"
nav_order: 1
permalink: "/es/gta-v/places/guide/concepts.html"
description: "En cualquier hilo sobre IPL o interiores aparecen seis palabras: IPL, interior, entity set, MLO, ytyp y archetype. Confundirlas es la primera causa de \"en…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Conceptos

En cualquier hilo sobre IPL o interiores aparecen seis palabras: IPL, interior, entity set, MLO, ytyp y archetype. Confundirlas es la primera causa de "en mi servidor funciona y en el tuyo no". Esta página da a cada palabra un significado preciso, muestra cómo se relacionan y termina con las reglas de build del juego que deciden si un interior existe siquiera.

> Solo hechos verificados. Todo lo que no pudimos confirmar en los datos del juego, en la documentación de FiveM o en código en ejecución se marca como **aún sin verificar**.

## El vocabulario

| Palabra | Qué es | Cómo se toca desde Lua |
|---|---|---|
| **IPL** | Un archivo de mapa con nombre que el juego carga en streaming. Al cargarlo se añade (o, en los IPL de "eliminación", se quita) contenido del mapa: la colocación de un interior, una fachada, props, un arreglo de LOD. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (cliente) |
| **Interior** | Un objeto en tiempo de ejecución que el juego construye a partir de la definición de un interior del mapa. Se le refiere con un **interior id** entero (un handle). `0` significa "ninguno / exterior". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (cliente) |
| **Sala (room)** | Una subdivisión de un interior (salón, baño). Las salas tienen un índice y un hash de nombre dentro de un interior. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Un grupo con nombre de props, paredes o muebles que pertenece a un interior y que se puede activar o desactivar en tiempo de ejecución (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | Interior "Map LOcation": el formato de archivo de un interior que tiene salas, portales y su propia colisión. Los interiores de Rockstar son MLO; también los que se compran a creadores de mapas. | No se llama; se hace streaming (carpeta `stream/` del recurso) |
| **ytyp / archetype** | Un archivo `.ytyp` declara **archetypes**: las definiciones (nombre, modelo, flags) que el juego usa para construir objetos del mapa, incluido un MLO. Una colocación en el mapa (`.ymap`, o un IPL) apunta después a un archetype por su nombre. | `GetInteriorLocationAndNamehash` devuelve el hash del nombre del archetype de un interior |

El manual de recursos de FiveM describe la misma relación entre ytyp y archetype desde el lado del creador de mapas: un ytyp se crea en la herramienta, se le añaden archetypes y las entidades colocadas eligen un archetype por nombre ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Cómo se relacionan

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

La pareja "nombre de IPL + nombre de archetype" de arriba sale de la entrada `biker.clubhouse.1` del catálogo de DisDev IPL (`mpbiker.json`: `ipls.base` y `archetype`), que se comprobó con el juego. Los datos de la lista de IPL también incluyen el nombre del MLO de cada IPL de colocación (notas de diseño de DisDev IPL, §1, fuente D1).

## Interior id frente a sala

El **interior id** identifica el interior completo. Una **sala** solo existe en relación con un interior:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Adaptado del ejemplo de [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) y de `GetInteriorRoomName.md`.)

Las salas importan para efectos a nivel de sala, como un modificador de timecycle: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` y después `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Nunca escribas un interior id a mano.** La investigación de DisDev IPL leyó el código del cargador más usado y encontró ids escritos como literales (`interiorId = 246273`). Los ids dependen de la build y del orden de carga, y el gestor de incidencias del cargador tiene informes de interiores rotos tras nuevas builds del juego (incidencias 183 y 186 de ese proyecto). La causa probable son esos literales (notas de diseño de DisDev IPL, §2.6 punto 1 y §2.7; "probable", no demostrado). Busca el id en tiempo de ejecución con `GetInteriorAtCoords(x, y, z)` y una coordenada que esté dentro del interior (ver página 3).

## Por qué algunos interiores existen sin ningún IPL

No todos los interiores se activan con un IPL. Hay dos casos verificados:

1. **Interiores que forman parte del mapa base.** Las casas de los tres protagonistas, el garaje de la primera y otros no tienen ningún IPL que pedir. En el catálogo de DisDev son entradas con una lista de IPL vacía (`"ipls": { "base": [], "byStyle": {} }`) y solo un archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) en `data/basegame.json`. Existen en cuanto el mundo se carga en streaming; los entity sets de su interior se pueden seguir activando y desactivando.
2. **Interiores añadidos por un recurso MLO personalizado.** Un recurso de mapa que hace streaming de un `.ytyp` y un `.ymap` crea su interior sin ningún IPL (no está en la lista de IPL del juego). Consulta la página 5 para ver qué pasa cuando un MLO así está donde estaría un interior del juego.

A la inversa, una entrada del catálogo puede **no tener ningún entity set** y ser solo IPL (una fachada, un cartel, un arreglo del mapa). El código de DisDev lo gestiona no pidiendo un handle de interior en ese caso.

> **Aún sin verificar:** la regla interna exacta que decide cuándo el juego instancia un interior a partir de una colocación (distancia, prioridad de streaming). No está documentada en nuestras fuentes; el comportamiento observado está en la página 2.

## Requisitos de build: `minBuild`, Legacy y Enhanced

Cada DLC añade interiores. Un servidor FiveM elige con `sv_enforceGameBuild` la build del juego con la que se ejecutan los clientes, y "cada build incluye todo el contenido y los cambios de las builds anteriores" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Así que un interior introducido por un pack necesita **al menos** la build de ese pack:

| `sv_enforceGameBuild` | Pack | Nombre comercial |
|---|---|---|
| 1 | base | Juego base sin ningún DLC |
| 1604 | mpchristmas2018 | Arena War (y todos los packs anteriores) |
| 2060 | mpsum | Summer Special (incluye el casino y el contenido del golpe al casino) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (sin nombre en la tabla de FiveM) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Fuente: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` también lista 3323 y 3788 entre los valores posibles de FiveM ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), pero no son opciones de `sv_enforceGameBuild` en esa tabla. El valor 3717, visto en algunos volcados de datos y en un comentario del manifiesto de un cargador, no es una opción de servidor (notas de diseño de DisDev IPL, §3).

Cómo leer la build en un script:

| Lado | Llamada | Resultado |
|---|---|---|
| Cliente | `GetGameBuildNumber()` | La build en ejecución. Compara con `>=`: existen builds internas superiores a las públicas (notas de investigación de DisDev IPL, §3). |
| Servidor | `GetGameBuildNumber()` | Siempre `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Lee el convar: `GetConvarInt('sv_enforceGameBuild', 0)`, donde `0` o sin definir significa la build por defecto de FiveM (1604 en el `shared/build.lua` de DisDev IPL). |

`GetConvarInt` está documentado en [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy frente a Enhanced

FiveM para GTA V Enhanced solo admite la última build (The Kortz Center Heist en el momento de escribir esto); esa build se carga por defecto y `sv_enforceGameBuild 1` carga el juego base sin DLC. Las builds anteriores de la tabla se aplican solo a Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Para los interiores esto significa: en Enhanced están disponibles todos los interiores de la última build, y un recurso puede incluir archivos de streaming solo para Enhanced en una carpeta `stream_enhanced` que sustituye a `stream` en los clientes Enhanced (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**En nuestras fuentes no hay ningún native oficial de "¿este cliente es Enhanced?".** DisDev IPL lo detecta en el cliente preguntando si un modelo que solo existe en el pack Enhanced está en los datos del juego:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` está documentado en [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). El servidor no puede ver los archivos del juego del cliente, así que da por hecho Legacy y deja que cada cliente se salte lo que no puede mostrar.

> **Aún sin verificar:** confirmar con un cliente Enhanced real que `s95` sigue siendo la mejor sonda en la última build; DisDev IPL todavía no ha informado de ningún interior exclusivo de Enhanced (notas de investigación de DisDev IPL, §4).

## Errores frecuentes

- **Tratar "interior" e "IPL" como lo mismo.** Un IPL puede ser solo una fachada o un arreglo; un interior puede existir sin IPL.
- **Escribir a mano un interior id** copiado de una lista de coordenadas o de otro script. Búscalo a partir de las coordenadas en tiempo de ejecución.
- **Pedir un interior de DLC en una build que no lo tiene.** Comprueba antes la build. `GetInteriorAtCoords` devuelve `0` cuando no hay interior en esas coordenadas ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); comprueba siempre `0` antes de usar el handle.
- **Llamar a `GetGameBuildNumber()` en el servidor** y concluir "build 0".
- **Comparar la build con `==`.** Usa `>=`.
- **Suponer que un MLO personalizado y el interior del juego pueden compartir sitio.** No pueden; consulta la página 5.

## Fuentes

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Código fuente de DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) y notas de diseño de DisDev IPL
