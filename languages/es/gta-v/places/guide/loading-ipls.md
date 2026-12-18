---
title: "Cargar y quitar IPL"
parent: "Guía del desarrollador"
grand_parent: "Lugares"
nav_order: 2
permalink: "/es/gta-v/places/guide/loading-ipls.html"
description: "Un IPL se carga por nombre, desde el cliente, con tres natives. Lo difícil no son las llamadas: es saber qué IPL van juntos, cuáles hay que quitar y cómo…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Cargar y quitar IPL

Un IPL se carga por nombre, desde el cliente, con tres natives. Lo difícil no son las llamadas: es saber qué IPL van juntos, cuáles hay que quitar y cómo evitar que varios scripts se deshagan el trabajo unos a otros. Esta página cubre los natives, el orden, los IPL de "eliminación" que impiden que se vean los edificios antiguos y lo que nos dicen los propios scripts del juego.

## Los tres natives

| Native | Firma | Lado | Archivo |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | cliente | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | cliente | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | cliente | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

El lado (solo cliente) sale de la tabla de natives de la investigación de DisDev IPL, comprobada con la base de datos de natives (notas de diseño de DisDev IPL, §5; la base de datos de natives). Las páginas de `natives-gta` solo dan los nombres y un ejemplo, así que el comportamiento de abajo es el que tienen los cargadores en funcionamiento.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

El nombre de IPL de arriba es el estilo "rico" de la oficina Arcadius en el `data/mpexecutive.json` de DisDev IPL.

Cosas que los natives **no** hacen por ti:

- La lista de IPL no está en la documentación: los nombres se sacan de volcados de datos. DisDev IPL incluye en su catálogo 895 nombres de IPL direccionables (notas de diseño de DisDev IPL, §7.6).
- El IPL solo existe si el juego del jugador tiene el DLC. En una build antigua la petición no sirve de nada, así que limítala por build (página 1).
- Los dos cargadores que leímos llaman a `RequestIpl` para cada IPL necesario cuando arranca el cliente, y dejan que el juego los cargue en streaming por distancia. Comentario de DisDev IPL: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Orden y dependencias

Los natives toman un nombre cada vez y no garantizan ningún orden entre la colocación del interior y la fachada. Lo que hace el código que leímos:

1. **Pedir todos los IPL del estado deseado de una sola pasada** (una tabla de nombres) y dejar que el juego haga el streaming. Ninguno de los dos cargadores necesitó un `Wait` entre llamadas.
2. **Pedir un estado y luego tocar el interior.** Los entity sets y los tintes solo se pueden fijar en un interior que exista y esté listo. Comprueba `IsInteriorReady(interior)` antes de aplicarlos (página 3).
3. **Quitar primero y luego pedir el reemplazo** cuando dos estados se excluyen entre sí (ver abajo), para que la colocación antigua nunca se vea con la nueva.

> **Aún sin verificar:** ninguna fuente que tengamos dice si `RequestIpl` seguido inmediatamente de un native de interior en el mismo frame puede fallar. Ambos cargadores lo evitan esperando a `IsInteriorReady`. Haz lo mismo.

### Sin estado: lleva la cuenta de lo que cargaste

`IsIplActive` es barato, y el helper habitual es:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Este es el helper del cargador que usan la mayoría de los servidores (`lib/common.lua`, función `EnableIpl`). DisDev IPL guarda su propia tabla de lo que pidió y llama a `RemoveIpl` solo para los nombres que pidió, más las listas explícitas de "eliminación" que se describen a continuación. Motivo: si dos recursos comparten el mundo, "quitar todo lo que parezca mío" rompe al otro.

> **Aún sin verificar:** no está documentado si las llamadas repetidas a `RequestIpl` para un IPL ya cargado son inocuas. Evítalas.

## IPL de eliminación: edificios antiguos, duplicados y huecos

Algunas actualizaciones del mapa sustituyen un edificio. El estado nuevo es un IPL y el estado antiguo son otros IPL que hay que **quitar**, o tendrás geometría superpuesta (duplicados), parpadeos o el interior antiguo visible a través del nuevo.

Un ejemplo verificado del catálogo de DisDev (`data/basegame.json`, entrada `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Significado: pide la colocación de "eliminación" y quita los dos IPL de obra. Uno mayor (`data/mp2025_02.json`, entrada `mansions.villa.vinewood`) pide la villa nueva y sus LOD, y quita la mansión original, los props originales, las barandillas originales, los postigos y las carreteras originales:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

Las reglas que aplica DisDev IPL (`client/apply.lua`, `Apply.iplPlan` y `Apply.syncIpls`):

- un IPL que quiere cualquier estado activo nunca lo quita otro (gana el deseado);
- un IPL listado en `remove` solo se quita mientras su interior está activo, y se **vuelve a pedir** cuando el interior se desactiva;
- los IPL de los otros estados exclusivos del mismo lugar se quitan si están cargados (`exclusiveWith`), de modo que un lugar nunca tiene dos estados a la vez.

### El intercambio de IPL "genérico" (huecos de LOD)

Algunas villas tienen un IPL "genérico" que hay que quitar mientras el jugador está cerca, o se rompen los LOD. Un cargador lo quita cuando el jugador está a menos de 200 m y lo vuelve a pedir más allá. Es una regla escrita a mano (`client/specials.lua`, etiqueta `mansionGenericSwap`; el otro cargador tiene la misma regla en `lib/observers/mansionCullHandler.lua`, con sondeo cada 1000 ms). Se comprueba solo en un tick lento, no en cada frame.

## Qué hacen los propios scripts del juego

Leemos scripts decompilados del juego solo para extraer hechos (no se copia ningún código). Hechos verificados relevantes para la carga:

- Los scripts del juego que gestionan interiores (por ejemplo `am_mp_biker_warehouse` para los laboratorios de moteros) activan **entity sets** en el interior y añaden timecycles a las salas; las etapas de la planta de cannabis son **acumulativas** (etapa 1, luego 1 y 2, luego 1 a 3) (notas de diseño de DisDev IPL, §6.1, a partir de la documentación de FiveM).
- El juego dibuja los nombres de la organización y del club con scaleform movies en render targets (página 4), en scripts como `am_mp_property_int` (cabecera de `client/signage.lua`).

> **Aún sin verificar:** qué IPL pide o quita el script freemode al inicio de la sesión, y en qué orden. No extrajimos esa lista de los scripts decompilados (los archivos son muy grandes; ver las notas de investigación de DisDev IPL, §1 "Limite de cette session"). No te fíes de ninguna afirmación al respecto hasta que se lea.

## Errores frecuentes

- **Dos recursos que cargan los mismos IPL** (un cargador clásico más el tuyo). Se pelean: uno quita lo que pide el otro. Usa un solo recurso de IPL (página 5).
- **Quitar un IPL que no pediste**, lo que rompe a otro recurso o los IPL de arreglo del propio mapa.
- **Olvidar la lista de eliminación de un reemplazo**, y ver entonces un edificio doble o la fachada original a través de la nueva.
- **Pedir un IPL en una build que no lo tiene**, y depurar luego un interior "vacío" (página 5).
- **No devolver un estado exclusivo**: cambiar el estilo de una oficina solo pidiendo el IPL nuevo deja cargado el antiguo. Quita primero el IPL del estilo antiguo.
- **Cargarlo todo para todos los jugadores**, incluidas escenas lejanas (North Yankton, la isla de Cayo Perico). DisDev IPL las mantiene desactivadas por defecto (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Fuentes

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Notas de diseño de DisDev IPL
- Código fuente de DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, el formato del catálogo de DisDev IPL
- `bob74_ipl` (MIT, solo lectura): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- la documentación de FiveM
