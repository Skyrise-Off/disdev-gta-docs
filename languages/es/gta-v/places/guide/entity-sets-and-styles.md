---
title: "Entity sets, tintes y estilos"
parent: "Guía del desarrollador"
grand_parent: "Lugares"
nav_order: 3
permalink: "/es/gta-v/places/guide/entity-sets-and-styles.html"
description: "Una vez que existe un interior, su aspecto es sobre todo una lista de entity sets que activas y desactivas, más un tinte para algunos. Esta página cubre…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity sets, tintes y estilos

Una vez que existe un interior, su aspecto es sobre todo una lista de **entity sets** que activas y desactivas, más un **tinte** para algunos. Esta página cubre cómo encontrar el handle del interior, cambiar sets, colorearlos, cuándo hace falta `RefreshInterior` y el patrón de sets numerados (`cash_set_01` a `cash_set_24`).

## Encontrar el handle del interior

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Firma | Notas | Archivo |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Usa un punto **dentro** del interior. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Igual, pero pasas el nombre del tipo de interior. La documentación señala que `GetInteriorAtCoords` devuelve el mismo resultado sin el tipo. Úsalo solo para apuntar a un archetype concreto en un lugar compartido. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0` cuando la entidad está fuera. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Protege contra handles obsoletos. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | El interior está lo bastante cargado como para modificarlo. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Posición y hash del nombre del archetype; úsalo para comprobar qué interior obtuviste (página 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Notas del código en ejecución:

- En Lua, el último native devuelve dos valores: `local _, hash = GetInteriorLocationAndNamehash(interior)` (`client/apply.lua` de DisDev IPL).
- `GetInteriorAtCoords` puede devolver `0` mientras el interior aún se está cargando en streaming. El watcher de DisDev IPL simplemente lo vuelve a intentar cada 250 ms mientras el jugador está cerca, durante 20 s como máximo, y luego vuelve a su tick de reposo (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Elige una coordenada **en medio de una sala**, no en una pared ni en la puerta. El catálogo de DisDev usa "un punto dentro del interior" para cada entrada (notas de investigación de DisDev IPL, §7).

> **Aún sin verificar:** las páginas de natives de arriba no dicen nada sobre la semántica de la cadena `interiorType`. El comentario de la documentación lista ejemplos (`"V_Michael"`, `"V_Franklins"`...), pero el código de DisDev IPL evita el native y usa `GetInteriorAtCoords` más una comprobación del archetype.

## Cambiar entity sets

| Native | Firma | Archivo |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Todos son del lado cliente. Los nombres de set son cadenas simples que pertenecen a un interior (`walls_01`, `furnishings_02`, `cash_set_03`). Los nombres no se comparten entre interiores; el mismo nombre puede existir en varios.

```lua
local function setActive(interior, set, on)
    local active = IsInteriorEntitySetActive(interior, set)
    if on and not active then
        ActivateInteriorEntitySet(interior, set)
    elseif not on and active then
        DeactivateInteriorEntitySet(interior, set)
    end
end

setActive(interior, 'walls_02', true)
setActive(interior, 'walls_01', false)
RefreshInterior(interior)         -- once, after the batch
```

Por qué comprobar antes `IsInteriorEntitySetActive`: hace que tu código sea **idempotente**. Aplicar dos veces el mismo estado no cuesta ningún cambio y, lo que es más importante, te permite decidir si hace falta un refresco.

### Los estilos suelen ser "grupos exclusivos"

Un "estilo" de un interior (paredes de ladrillo o lisas, tres packs de mobiliario) es, en la práctica, un grupo de entity sets de los que **uno** debe estar activo. Desactiva siempre los demás:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Saltarse la mitad de "desactivar" es el motivo más común de que se dibujen dos estilos de pared uno encima de otro.

## Tintes

Algunos entity sets aceptan un índice de color.

| Native | Firma | Archivo |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

El archivo de la documentación lleva el nombre antiguo del native (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). El mismo native aparece en la base de datos de natives con el nombre `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (la base de datos de natives); la investigación de DisDev IPL lo registra como introducido en la build 877 de FiveM con ese nombre, y anota que la documentación de natives de citizenfx aún lista el nombre `_COLOR` (notas de investigación de DisDev IPL, §5). **En Lua, los dos cargadores que leímos llaman a `SetInteriorEntitySetColor`** y funciona. Si tu linter o tu editor solo conoce `SetInteriorEntitySetTintIndex`, la firma es la misma.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Qué recordar:

- El índice de color es un **índice de paleta específico del interior**, no un valor RGB. El rango válido depende del interior: DisDev IPL guarda un `max` por entrada (3 para la villa de Vinewood en `data/mp2025_02.json`, 9 para las paredes de la sede de moteros).
- **Activa el set y luego coloréalo.** Los dos cargadores que leímos lo hacen en ese orden. No está documentado si el color de un set inactivo se mantiene (**aún sin verificar**; la propia investigación de DisDev IPL marca "to verify in game" para los estilos de la villa).
- **No existe ningún native que lea el tinte.** Guarda el valor que fijaste en tu propia tabla (notas de investigación de DisDev IPL, §5).
- Pasar un tipo equivocado falla en silencio: un cargador pasó un booleano donde va el nombre del set, y el tinte nunca se aplicó (notas de investigación de DisDev IPL, §2.6 punto 2).

## ¿Cuándo hace falta `RefreshInterior`?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) no tiene descripción. Lo que hace de forma consistente el código que leímos:

- Después de **un lote** de activaciones, desactivaciones y cambios de color, llámalo **una vez** para el interior.
- Después de `SetInteriorRoomTimecycle`, llámalo también ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) lo muestra en su ejemplo).
- No lo llames cuando no cambió nada. DisDev IPL compara el estado objetivo con lo que está activo y llama a `RefreshInterior` solo si algo cambió (`client/apply.lua`, `Apply.interior`).
- No lo llames en cada frame ni en un bucle de cambios individuales.

> **Aún sin verificar:** el mecanismo exacto (qué reconstruye el refresco) y su coste. Una nota de investigación de DisDev marca como no medido el coste visual de `RefreshInterior`: quitar y restaurar un set grande podría hacer parpadear el interior (la documentación de FiveM, "to verify in game"). Si animas un elemento de decoración, es preferible generar pequeños objetos móviles en lugar de conmutar un entity set grande.

## Sets numerados: el patrón `cash_set_01` a `cash_set_24`

Varios interiores exponen una familia de sets que solo se diferencian en un número. Las oficinas de CEO tienen de `cash_set_01` a `cash_set_24`; los props "swag" vienen en tres niveles de llenado (`swag_art`, `swag_art2`, `swag_art3`). Genera los nombres, nunca los escribas a mano:

```lua
local function cashSet(n) return ('cash_set_%02d'):format(n) end   -- cash_set_01 .. cash_set_24

--- Show "level" cash piles; everything above is hidden.
local function setCashLevel(interior, level)
    for n = 1, 24 do
        setActive(interior, cashSet(n), n <= level)
    end
    RefreshInterior(interior)
end
```

Si los sets de dinero son **acumulativos** (el set 03 contiene los sets 01 y 02) o cada uno es una pila independiente **no está confirmado** en nuestras fuentes (DisDev IPL modela cada uno como una opción independiente y dice que la lógica por nivel necesita los scripts del juego para confirmarse: **aún sin verificar**). El código de arriba trata `n <= level` como "mostrar pilas hasta el nivel", que es una decisión de visualización, no una afirmación sobre el juego.

Donde el comportamiento acumulativo **sí** está verificado:

- Alijos de la sede de moteros: tres niveles, acumulativos: nivel 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, variante `stash_meth`; la documentación de FiveM, §3).
- Etapas de las plantas de la granja de cannabis: etapa 1, luego 1 y 2, luego 1 a 3 (notas de investigación de DisDev IPL, §6.1).
- Laboratorio de cocaína: el juego activa `table_equipment` **y** `table_equipment_upgrade` a la vez para el laboratorio mejorado; otro cargador sustituye uno por el otro (notas de investigación de DisDev IPL, §6.1).

## Timecycles de sala (opcional)

Para teñir la luz de una sala (DisDev IPL lo hace en algunos laboratorios):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Los tres están en natives. Comprueba los nombres de los modificadores de timecycle en los datos del juego antes de usarlos (los datos del juego).

## Errores frecuentes

- **Usar una coordenada en la calle** junto al interior: `GetInteriorAtCoords` devuelve `0`.
- **Aplicar sets antes de `IsInteriorReady`.** Los dos cargadores que leímos esperan primero un handle válido y listo; el efecto de llamar demasiado pronto no está documentado (**aún sin verificar**), así que no cuentes con él.
- **No desactivar los demás miembros de un grupo exclusivo**, lo que produce dos estilos a la vez.
- **Escribir a mano 24 nombres de set** y equivocarse en uno. Genéralos.
- **Un `RefreshInterior` por set**: agrupa y refresca una vez.
- **Reaplicarlo todo cada vez** que el jugador se mueve. Aplica la **diferencia** y solo cuando algo cambió.
- **Aplicar sets a un interior que no es tuyo** (un MLO personalizado en el mismo sitio): comprueba antes el archetype (página 5).
- **Esperar que el estado persista.** Los entity sets son estado en tiempo de ejecución del cliente. DisDev IPL olvida lo que aplicó cuando el jugador se va, "the game may unload it", y lo aplica de nuevo al volver (`client/apply.lua`, `Apply.forget`). Haz lo mismo (página 6).

## Fuentes

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- la base de datos de natives
- Código fuente de DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Notas de diseño de DisDev IPL, `bob74_ipl` (MIT, solo lectura): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
