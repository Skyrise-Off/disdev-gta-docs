---
title: "Usar DisDev IPL"
parent: "Guía del desarrollador"
grand_parent: "Lugares"
nav_order: 7
permalink: "/es/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL es un recurso independiente (sin framework y sin dependencias) que carga interiores y estados del mapa de GTA V y GTA Online a partir de un…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Usar DisDev IPL

DisDev IPL es un recurso independiente (sin framework y sin dependencias) que carga interiores y estados del mapa de GTA V y GTA Online a partir de un catálogo, sincroniza desde el servidor las elecciones de estilo y expone un pequeño conjunto de exports. Si prefieres no escribir tú mismo la carga, el orden, la detección de conflictos y la sincronización que se describen en las páginas 2 a 6, puedes pedirle que haga el trabajo. Tiene licencia MIT.

Esta página es una referencia rápida. La lista completa de interiores y los estilos y coordenadas de cada uno están en la documentación del repositorio de DisDev IPL.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

No incluye ningún archivo del juego: cada IPL, interior y entity set se carga por nombre desde el propio juego del jugador. No tiene afiliación ni respaldo de Rockstar Games ni de Take-Two Interactive.

## Instalación

1. Pon la carpeta `disdev-ipl` en `resources`.
2. Añade `ensure disdev-ipl` a `server.cfg`, **después de detener cualquier otro cargador de IPL** (página 5).
3. Arranca el servidor. La consola imprime una línea, por ejemplo `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

No hace falta nada más. El `config.lua` opcional tiene los grupos que cargar (`world`, `online`, `northyankton`, `cayoperico`), las elecciones por interior, una lista de interiores que nunca se tocan, la persistencia y los carteles. Un comando de consola del servidor, `ipl`, cambia los estilos para todos y los mantiene tras un reinicio (ACE `command.ipl`).

## Ids de interior

Los interiores se direccionan con un id de texto del catálogo, como `executive.office.arcadius` o `biker.clubhouse.1`. Lístalos desde código:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Exports del servidor

| Export | Devuelve |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, o `false, reason, detail` |
| `GetStyle(id)` | elecciones efectivas, o `nil, reason` |
| `ResetStyle(id)` | `true`, o `false, reason` |
| `SetEnabled(id, state)` | `true`, o `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, o `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, o `false, reason, detail` (un `choices` nulo borra la vista) |
| `ListInteriors(filter?)` | lista de `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | entrada del catálogo más el estado actual, o `nil, reason` |

`choices` acepta los campos `style`, `tint`, `tints`, `variants`, `options` y `sign` (cualquier otro campo se rechaza). `options` es `{ name = boolean }` con los nombres de opción de la entrada del catálogo del interior (para la oficina Arcadius: `chairs`, `booze`, `cash_01` a `cash_24`, `swag_art`...). `sign` es texto plano en los interiores que tienen cartel. `opts.persist = false` deja un cambio fuera del estado guardado.

Motivos que se devuelven al fallar: `unknown_interior`, `invalid_choice`, `needs_build` (el detalle es la build necesaria), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Comportamiento que conviene conocer:

- Cada llamada se valida; una no válida no cambia nada.
- Una llamada hecha antes de que el recurso esté listo se pone en cola y devuelve `true, 'queued'` (la cola está acotada).
- El evento local de servidor `disdev-ipl:ready` se dispara cuando el estado está listo, después de cada arranque del recurso.
- Una llamada que no cambia nada se ignora; los cambios reales se publican como máximo una vez cada 250 ms.
- **Si un jugador puede provocar una de tus llamadas** (un botón, un menú), límitala por tu lado, por ejemplo una llamada por jugador cada pocos segundos. Cada cambio real llega a todos los jugadores.
- El texto de un cartel es texto plano: `~`, `<` y `>` (códigos de formato del juego) se rechazan.

## Exports del cliente

Locales al jugador.

| Export | Función |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Vista previa local, que se quita cuando el jugador sale del interior (32 a la vez como máximo) |
| `GetActive(id)` | Elecciones efectivas en este cliente, o `nil, reason` |
| `IsReady(id)` | `true` una vez que el interior está cargado y configurado |
| `OnReady(id, cb)` | Llama a `cb(interiorHandle)` una vez, cuando el interior está cargado y configurado |
| `GetInteriorAt(coords)` | Id de catálogo del interior gestionado en esas coordenadas, o `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Cualquier IPL del juego por nombre, con la comprobación de build cuando se conoce la build |
| `ListInteriors(filter?)` / `GetInterior(id)` | Como en el servidor, con la disponibilidad comprobada contra el juego de este cliente |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

El evento local de cliente `disdev-ipl:applied` (`id`, `choices`) se dispara al entrar y después de cada cambio real, de modo que los scripts que colocan objetos no los rehacen en balde.

## Cuándo usarlo y cuándo no

Úsalo si necesitas interiores con estilo y sincronizados sin escribir la lógica de carga. Escribe la tuya si solo necesitas un IPL en una sola build y quieres cero dependencias extra: con las páginas 2 y 3 basta. En ambos casos, ejecuta **un** cargador de IPL (página 5).

## Errores frecuentes

- **Ejecutar DisDev IPL junto con otro cargador de IPL.** Avisa, pero no detiene al otro.
- **Llamar a `SetStyle` en un bucle** o desde un evento provocado por el cliente sin ningún límite por tu lado.
- **Colocar props antes de `OnReady`** (puede que el interior aún no esté cargado).
- **Suponer que el interior existe en todas las builds.** Comprueba `available` / `reason` en `ListInteriors` o `GetInterior`.
- **Escribir a mano ids de otro cargador.** Usa los ids del catálogo.

## Fuentes

Código fuente de DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
