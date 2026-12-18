---
title: "Recetas"
parent: "Guía del desarrollador"
grand_parent: "Lugares"
nav_order: 4
permalink: "/es/gta-v/places/guide/recipes.html"
description: "Cinco recetas cortas con patrones probados: cargar una propiedad con un estilo, cambiar el estilo para todos desde el servidor, detectar \"el jugador está…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Recetas

Cinco recetas cortas con patrones probados: cargar una propiedad con un estilo, cambiar el estilo para todos desde el servidor, detectar "el jugador está dentro" sin un bucle por frame, teletransportarse dentro con seguridad y dibujar el nombre de una organización o de un club en su cartel. Los fragmentos son versiones recortadas de lo que hace DisDev IPL; suponen el helper `setActive` de la página 3.

## 1. Cargar una propiedad con un estilo (cliente)

Ejemplo: la oficina de CEO Arcadius. Cada estilo es un IPL (nombres del `data/mpexecutive.json` de DisDev IPL).

```lua
local OFFICE = {
    coords = vec3(-141.1987, -620.913, 168.8205),   -- a point inside the office
    styles = {
        warm = 'ex_dt1_02_office_01a', classical = 'ex_dt1_02_office_01b', vintage = 'ex_dt1_02_office_01c',
        contrast = 'ex_dt1_02_office_02a', rich = 'ex_dt1_02_office_02b', cool = 'ex_dt1_02_office_02c',
        ice = 'ex_dt1_02_office_03a', conservative = 'ex_dt1_02_office_03b', polished = 'ex_dt1_02_office_03c',
    },
}

local function loadOffice(style)
    for name, ipl in pairs(OFFICE.styles) do
        if name ~= style and IsIplActive(ipl) then RemoveIpl(ipl) end   -- one style at a time
    end
    local wanted = OFFICE.styles[style]
    if wanted and not IsIplActive(wanted) then RequestIpl(wanted) end
end

-- later, when the player is near (see recipe 3), with the interior ready:
local function decorate(interior, withCash)
    setActive(interior, 'office_chairs', true)
    setActive(interior, 'cash_set_01', withCash)
    RefreshInterior(interior)
end
```

Comprueba antes la build: esta oficina necesita la build 1604 o superior (`minBuild` en el catálogo).

## 2. Cambiar el estilo en tiempo de ejecución, para todos

Quieres que decida el **servidor** (un comando de admin, una compra, un evento de trabajo) y que **todos** los clientes, incluidos los que entran tarde, lo muestren.

### ¿State bag o evento?

| | State bag (`GlobalState`) | Evento de red |
|---|---|---|
| Jugadores que entran tarde | Leen el valor actual (DisDev IPL lo lee una vez al arrancar el cliente) | Se lo pierden si no lo reenvías al conectarse |
| Varios cambios en un tick | Tú eliges cuándo escribir (DisDev IPL agrupa las escrituras, ver abajo) | Un evento por cada uno |
| `sv_stateBagStrictMode true` | Solo escribe el servidor: es lo que quieres | No le afecta |

Para un **estado del mundo compartido y persistente** un state bag encaja mejor. Usa un evento para efectos puntuales. Fuentes: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (el estado global es "server-set, client-read"; con `sv_stateBagStrictMode` solo el servidor puede modificar un state bag).

### Servidor

```lua
-- server: the only writer. Validate everything, a client never sends this value.
local STYLES = { warm = true, classical = true, vintage = true, contrast = true, rich = true,
                 cool = true, ice = true, conservative = true, polished = true }

local function setOfficeStyle(style, cash)
    if not STYLES[style] then return false, 'invalid_style' end
    GlobalState['myres:office'] = { style = style, cash = cash == true }   -- replicated to all clients
    return true
end
```

### Cliente

```lua
-- apply the value when it changes AND once at start (read the current value; do not wait for a change)
local function apply(value)
    if type(value) ~= 'table' then return end
    -- validate: the server is trusted, but a client script must never break on a bad value
    loadOffice(value.style)
    state.wantedCash = value.cash
    state.dirty = true            -- the watcher (recipe 3) re-applies when the player is near
end

AddStateBagChangeHandler('myres:office', 'global', function(_, _, value) apply(value) end)
CreateThread(function() apply(GlobalState['myres:office']) end)
```

Detalles que merece la pena copiar de DisDev IPL:

- **El handler recibe el nuevo `value` como argumento.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): no leas `GlobalState[...]` dentro del handler.
- **Lee el valor actual una vez al arrancar** (`GlobalState['...']`) y después sigue los cambios (`client/main.lua`).
- **Agrupa los cambios.** DisDev IPL escribe el bag como máximo una vez cada 250 ms y el cliente pide una sincronización por tick, sin importar cuántas cosas cambiaron (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Valida en ambos lados.** El cliente comprueba cada id y cada opción con su propio catálogo, de modo que un bag falsificado o desajustado no pueda romperlo (`client/apply.lua`, `validLayers`).
- **Persiste en el servidor** si la elección debe sobrevivir a un reinicio: DisDev IPL usa el almacén clave-valor del recurso, una clave por interior modificado (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Vista por jugador** (un visitante ve la decoración del propietario): escribe `Player(src).state:set('myres:view', value, true)` desde el servidor y escucha con el filtro de bag `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **No te fíes de una petición del cliente para cambiar el estilo.** Si un jugador puede provocarlo (un menú), valida, limita la frecuencia y comprueba la propiedad en el servidor antes de escribir el bag.

## 3. Detectar "el jugador está dentro" con poco coste

No necesitas un bucle `Wait(0)`, y rara vez necesitas siquiera un bucle rápido.

**Opción A: sondear en un tick lento**, comparando el handle que te interesa:

```lua
-- 500 ms is enough to know "inside / outside"; what you do at 60 fps is a separate decision
CreateThread(function()
    local last = 0
    while true do
        local current = GetInteriorFromEntity(PlayerPedId())   -- 0 outside
        if current ~= last then
            last = current
            TriggerEvent('myres:interiorChanged', current)
        end
        Wait(500)
    end
end)
```

Este es el patrón del cargador que usan la mayoría de los servidores (`lib/observers/interiorIdObserver.lua`, 500 ms) y de `Apply.whileInside` de DisDev IPL (comprobar cada 500 ms, dibujar por frame solo mientras se está dentro).

**Opción B: filtrar primero por distancia** (lo mejor cuando tienes muchos interiores). DisDev IPL coloca cada interior en una cuadrícula de 256 m, duerme 1500 ms cuando ningún interior está dentro de las 9 celdas alrededor del jugador, y despierta a 250 ms solo mientras un interior cercano al jugador aún se está cargando (`client/watcher.lua`). En reposo el coste es una lectura de posición y nueve consultas de celda cada 1,5 s.

**Si necesitas trabajo por frame dentro** (dibujo, culling), ejecútalo solo mientras estás dentro y deja que el hilo duerma fuera:

```lua
local function whileInside(interior, state, frame)
    local inside, nextCheck = false, 0
    while not state.stop do
        local now = GetGameTimer()
        if now >= nextCheck then
            inside = GetInteriorFromEntity(PlayerPedId()) == interior
            nextCheck = now + 500
        end
        if inside then frame(); Wait(0) else Wait(500) end
    end
end
```

Crea ese hilo cuando el jugador se acerque y pon `state.stop = true` cuando se aleje.

## 4. Teletransportarse dentro de un interior con seguridad

Teletransportarse a un interior que aún no se ha cargado en streaming hace caer al jugador por el suelo o a un vacío. Lo que hace el teletransporte de depuración de DisDev IPL (`client/debug.lua`, `Debug.teleport`):

```lua
local function teleportIn(p)               -- p = vector4 (x, y, z, heading)
    local ped = PlayerPedId()
    DoScreenFadeOut(250)
    local t = GetGameTimer() + 1000
    while not IsScreenFadedOut() and GetGameTimer() < t do Wait(0) end   -- bounded wait

    RequestCollisionAtCoord(p.x, p.y, p.z)
    SetEntityCoordsNoOffset(ped, p.x, p.y, p.z, false, false, false)
    SetEntityHeading(ped, p.w)

    t = GetGameTimer() + 5000
    while not HasCollisionLoadedAroundEntity(ped) and GetGameTimer() < t do
        RequestCollisionAtCoord(p.x, p.y, p.z)    -- ask again while waiting
        Wait(50)
    end
    DoScreenFadeIn(250)
end
```

Natives: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Reglas que lo hacen robusto:

- **Pide el IPL antes del teletransporte**, para que el interior tenga la oportunidad de cargarse en streaming (receta 1).
- **Toda espera tiene un tiempo límite** (1 s para el fundido, 5 s para la colisión). Un teletransporte que espera para siempre deja colgado al jugador.
- **Sigue pidiendo la colisión** mientras esperas (la llamada a `RequestCollisionAtCoord` dentro del bucle).
- Fundido a negro y de vuelta: oculta la aparición brusca de objetos y el "asentamiento" del interior.
- Para un interior con entity sets, aplícalos **después** de llegar, cuando `IsInteriorReady(interior)` (página 3), no antes.

> **Aún sin verificar:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) aparecen en la investigación de DisDev IPL como útiles para mantener un interior en memoria antes de aplicar sets lejos del jugador (notas de investigación de DisDev IPL, §5), pero ni la documentación ni nuestro código muestran el comportamiento exacto. Hoy no se usan en DisDev IPL.

## 5. Nombres de organización y de club en carteles (render targets, scaleform)

Las oficinas de CEO muestran el nombre de la organización en una pantalla de pared; las sedes de moteros muestran el nombre del club en una pizarra. Los nombres **no** son entity sets: el juego dibuja una scaleform movie sobre un **render target con nombre** enlazado a un modelo de prop. DisDev IPL lo hace como los scripts del juego (`client/signage.lua`, cabecera: "am_mp_property_int").

Definiciones comprobadas con el juego (`shared/catalogue.lua`):

| Cartel | Render target | Modelo | Película de Scaleform | Método y parámetros |
|---|---|---|---|---|
| Oficina de CEO | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; render target grande; rect de dibujo `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Sede de moteros | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; render target grande; rect de dibujo `{0.0975, 0.105, 0.235, 0.35}` |

El argumento `style` del cartel de la oficina es un entero por estilo de oficina: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

La secuencia, una sola vez, cuando el jugador se acerca a un interior que tiene un texto de cartel:

```lua
RegisterNamedRendertarget('prop_ex_office_text', false)           -- only if not already registered
LinkNamedRendertarget(GetHashKey('ex_prop_ex_office_text'))       -- only if not already linked
local renderId = GetNamedRendertargetRenderId('prop_ex_office_text')

local movie = RequestScaleformMovie('ORGANISATION_NAME')
while not HasScaleformMovieLoaded(movie) do Wait(50) end          -- add a timeout in real code

BeginScaleformMovieMethod(movie, 'SET_ORGANISATION_NAME')
ScaleformMovieMethodAddParamLiteralString('My Company')           -- the text
ScaleformMovieMethodAddParamInt(8)                                -- style: polished
ScaleformMovieMethodAddParamInt(0)
ScaleformMovieMethodAddParamInt(0)
EndScaleformMovieMethod()
SetScaleformMovieToUseLargeRt(movie, true)
```

Y **en cada frame, solo mientras el jugador está dentro** (usa `whileInside` de la receta 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Al salir: `SetScaleformMovieAsNoLongerNeeded(movie)` y `ReleaseNamedRendertarget('prop_ex_office_text')` si lo registraste tú.

Lo que DisDev IPL aprendió por las malas:

- **Un nombre de render target existe una sola vez en todo el juego.** Dos oficinas comparten `prop_ex_office_text`. Resérvalo con un **contador de uso**, libéralo solo cuando deja de usarlo el último usuario y hazlo **inmediatamente** al parar, nunca desde un hilo que despierta después: si no, el siguiente cartel (teletransporte de una oficina a otra) dibuja sobre un target que acaba de liberarse (`client/signage.lua`, `Signage.claim` / `unclaim`; también recogido en las lecciones del estudio, 13/12/2026).
- **Comprueba antes de registrar**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; libera solo lo que registraste (`owned`).
- **Carga la movie una vez y dibuja por frame solo dentro.** DisDev IPL carga cuando el jugador está dentro del radio del interior y dibuja solo cuando `GetInteriorFromEntity` dice que está dentro (comprobado cada 500 ms). No se ejecuta nada cuando no hay texto de cartel.
- **Pon un tiempo límite a la carga del scaleform** (5 s) y registra un log una sola vez si falla.
- **El texto del cartel es texto plano.** DisDev IPL rechaza `~`, `<` y `>` (códigos de formato del juego) para que el nombre que elige un jugador no pueda inyectar formato (README).
- **La versión de otro cargador** del cartel de la oficina itera con `Wait(0)` mientras el jugador esté en el lugar (notas de investigación de DisDev IPL, §2.6 punto 6). Evítala.

Natives usados, todos en natives: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Aún sin verificar:** el significado de los dos últimos parámetros enteros de `SET_ORGANISATION_NAME` y del último parámetro de `DrawScaleformMovie` no está documentado en nuestras fuentes (DisDev IPL pasa `0, 0` y `0`, como hace el juego). Los nombres de las discotecas son entity sets, no un cartel (notas de investigación de DisDev IPL, §8).

## Errores frecuentes

- **Escribir el state bag desde el cliente**, o desde un evento de red sin comprobar quién lo pidió.
- **Leer `GlobalState[key]` dentro del handler de cambio** (aún contiene el valor antiguo).
- **Olvidar la lectura inicial**: un cliente que arranca después de fijar el valor muestra el estilo por defecto.
- **Un hilo `Wait(0)` permanente "para saber si el jugador está dentro".** Sondea cada 500 ms y ejecuta el trabajo por frame solo dentro.
- **Teletransportarse primero y pedir la colisión después**, o esperar la colisión sin tiempo límite.
- **Registrar un render target dos veces** o liberar uno que otro cartel aún usa.
- **No devolver `SetTextRenderId` al target por defecto**: todas las demás llamadas de dibujo van entonces al cartel.
- **Cargar una scaleform movie en cada frame** en lugar de una sola vez.

## Fuentes

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (archivos nombrados arriba)
- Código fuente de DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, solo lectura): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
