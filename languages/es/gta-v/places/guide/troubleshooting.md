---
title: "Solución de problemas"
parent: "Guía del desarrollador"
grand_parent: "Lugares"
nav_order: 5
permalink: "/es/gta-v/places/guide/troubleshooting.html"
description: "Cuando un interior se ve negro, vacío, sin suelo, parpadeando o \"mezclado\", la causa casi siempre está en una lista corta. Esta página da primero la tabla…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Solución de problemas

Cuando un interior se ve negro, vacío, sin suelo, parpadeando o "mezclado", la causa casi siempre está en una lista corta. Esta página da primero la tabla de síntomas y después las comprobaciones en el orden que encuentra la causa más rápido.

> Solo las causas que verificamos en los datos del juego, en la documentación de FiveM o en código en ejecución se dan como hecho. Las causas plausibles pero sin confirmar dicen **probable**. Las lagunas se marcan como **aún sin verificar**.

## Tabla de síntomas

| Síntoma | Causa verificada o probable | Comprobación | Solución |
|---|---|---|---|
| El interior está **negro o vacío**, sin props | La build del juego es demasiado antigua para ese pack | `GetGameBuildNumber()` en el cliente frente a la tabla de packs (página 1) | Sube `sv_enforceGameBuild` al menos a la build del pack, o esconde el interior en builds antiguas |
| Igual | El IPL nunca se pidió, o lo quitó otro script | `IsIplActive(name)` en la consola F8 | Pídelo; averigua quién lo quita (ver "dos recursos de IPL") |
| Igual | El interior aún se está cargando en streaming | `IsInteriorReady(interior)` es `false` | Espera y reintenta. DisDev IPL reintenta cada 250 ms hasta 20 s mientras el jugador está cerca |
| Igual | Buscaste el interior en una coordenada equivocada | `GetInteriorAtCoords` devuelve `0` | Usa un punto en medio de una sala |
| Igual, solo tras una **actualización del juego** | Un interior id escrito a mano ya no coincide | Busca ids numéricos en tu código | Busca el id en tiempo de ejecución (causa probable de los mismos informes en otro cargador, notas de investigación de DisDev IPL, §2.6 punto 1; probable, no demostrado) |
| **Faltan** props o muebles, paredes desnudas | Entity sets sin aplicar, o aplicados antes de que el interior estuviera listo | `IsInteriorEntitySetActive(interior, set)` | Aplica tras `IsInteriorReady` y luego `RefreshInterior` una vez |
| **Dos estilos uno encima de otro** | Un grupo exclusivo quedó a medias activado | Lista los sets activos del grupo | Desactiva los demás (página 3) |
| **Color equivocado** o sin tinte | Set no activo al colorear, tipo equivocado o índice fuera de rango | El nombre del set es una cadena; el índice está dentro del rango del interior | Activa, luego `SetInteriorEntitySetColor`, luego refresca |
| **Agujero en el mapa**, falta el suelo, edificios a medias | Los IPL de arreglo del mapa base no están cargados, o se aplicó un IPL de "eliminación" sin su reemplazo | Compara con la lista de arreglos base de un cargador conocido (`gtav/base.lua`, cuyo comentario del manifiesto dice "Base IPLs to fix holes") | Carga los IPL de arreglo y de LOD del pack; mantén juntos la eliminación y el reemplazo (página 2) |
| **Edificio doble**, props duplicados, fachada antigua a través de la nueva | Los IPL del estado original siguen cargados | `IsIplActive` para cada IPL del estado antiguo | Quita los IPL del estado antiguo (página 2, "IPL de eliminación") |
| LOD rotos cerca de una villa | El IPL "genérico" de la villa sigue cargado cuando estás cerca | Distancia a la villa | Quítalo a unos 200 m o menos y vuelve a pedirlo más allá (página 2) |
| **La fachada parpadea** u oculta el interior (agencias de The Contract) | Un modelo de fachada cubre el interior y hay que hacerle culling | Estás dentro y la fachada se sigue dibujando | `EnableExteriorCullModelThisFrame(model)` y `DisableOcclusionThisFrame()` en cada frame, solo mientras estás dentro (ver abajo) |
| Parpadeo tras cambiar un estilo | **Probable:** `RefreshInterior` llamado muchas veces, o un estado antiguo aún cargado | Cuenta tus llamadas a `RefreshInterior` | Un refresco por lote; quita antes el IPL antiguo |
| **Faltan texturas**, props blancos o sin textura | **Aún sin verificar:** no hay pruebas verificadas suficientes para nombrar una causa. Los informes en el gestor de incidencias de un cargador tratan de LOD y texturas tras nuevas builds (incidencias 123, 185, 187, 189, 192 de ese proyecto, notas de investigación de DisDev IPL, §2.7) | ¿Está presente el IPL `*_lod` / `*_legacy_fixes` del pack? **Probable** | Carga los IPL de LOD y de arreglo del pack; prueba en la build exacta |
| El cartel o la pantalla de nombre está **en blanco** | Render target sin registrar o enlazar, movie sin cargar, o el dibujo se hace fuera del interior | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Sigue la receta 5 de la página 4 |
| Archetype **DIFFERENT** en el panel de depuración de DisDev IPL | Un MLO personalizado se carga en el mismo sitio (ver abajo) | Línea del panel `archetype <name> - DIFFERENT (custom MLO?)` | Deja que uno de los dos sea el dueño del lugar; DisDev IPL deja el interior intacto |
| **Dos recursos de IPL** en marcha | Los dos cargan y estilizan los mismos interiores y se deshacen el trabajo | Consola del servidor, lista de recursos | Detén todos menos uno (ver abajo) |
| Funciona en Legacy, nada en **Enhanced** | El contenido no está en la build Enhanced, o un archivo está en `stream` | Detecta la plataforma (página 1) | Incluye los archivos solo para Enhanced en `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype "DIFFERENT": un MLO personalizado sobre un interior del juego

Un pack de mapas puede cargar en streaming su propio interior exactamente donde hay un interior del juego. Entonces `GetInteriorAtCoords` devuelve **su** handle, y aplicarle los entity sets del juego no sirve de nada (o lo rompe).

DisDev IPL comprueba el archetype del interior que encontró con el que espera:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Cuando la comprobación falla, el recurso **deja ese interior intacto** y devuelve lo que cargó allí (`client/apply.lua`: `isOurs`, `markConflict`). Si el archetype de una entrada es desconocido, se omite la comprobación para que nunca haya una falsa alarma.

Cómo verlo: el panel de depuración de DisDev IPL (desactivado por defecto; `setr disdev_ipl_debug true` en `server.cfg`, y luego el comando `/ipldebug`, que necesita el ACE `command.ipldebug`) imprime el id, el archetype, el hash, los sets activos y la build, y añade `DIFFERENT (custom MLO?)` cuando el archetype no es el esperado.

Para hacer lo mismo en tu propio script, anota una vez el hash del archetype del interior del juego (imprime `GetInteriorLocationAndNamehash` dentro de él en un servidor sin modificar) y compáralo en tiempo de ejecución. También puedes saltarte un interior por id con `Config.Disabled` en DisDev IPL.

Combinaciones típicas donde ocurre: un MLO de comisaría, de concesionario o de hospital que sustituye al del juego base. El gestor de incidencias de un cargador tiene muchos informes así (notas de investigación de DisDev IPL, §2.7, "Conflits avec des MLO").

## Dos recursos de IPL a la vez

Dos recursos que piden y quitan IPL y cambian entity sets para los mismos interiores se deshacen el trabajo, en un orden que depende del momento de arranque: los resultados cambian de un reinicio a otro.

- DisDev IPL comprueba, al arrancar y cuando arranca cualquier recurso, estos nombres de recurso exactos: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, y muestra la advertencia `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). **No** los detiene, y no detecta una carpeta renombrada. Solo el nombre `bob74_ipl` se ha verificado como recurso; los demás nombres se han tomado de listas de la comunidad y aún hay que volver a comprobarlos (notas de investigación de DisDev IPL, §2.8).
- **Qué hacer:** ejecuta exactamente un cargador de IPL. Quita el otro de `server.cfg` (`ensure`) y reinicia.
- Un recurso que **depende** del otro cargador (uno de la lista se describe como una extensión de `bob74_ipl`) no se puede detener sin más; lee antes sus propias notas.
- No es un cargador de IPL, pero está relacionado: cualquier script que llame a `RemoveIpl` para nombres que tú también pides.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) te dice si otro recurso está en marcha (`started`, `starting`).

## Build demasiado antigua

En un cliente con una build antigua, un interior de un pack más nuevo puede no existir. DisDev IPL compara el `minBuild` del interior con la build (cliente: `GetGameBuildNumber()`, servidor: `sv_enforceGameBuild`) y:

- no hace nada con ese interior (sin estado a medio cargar, sin error de Lua);
- informa una sola vez en la consola del servidor: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- lo lista como no disponible con el motivo `needs_build` (lo devuelven `ListInteriors` y `GetInterior`).

Solución: pon `sv_enforceGameBuild <build>` en `server.cfg` (solo en el arranque, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) y reinicia.

## Culling de fachadas (agencias de The Contract y similares)

Cuando un modelo de fachada cubre un interior, díselo al renderizador en cada frame mientras el jugador está dentro:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Ejecútalo en un hilo que exista **solo mientras el jugador está dentro** de ese interior (página 4, receta 3). DisDev IPL usa para esto una etiqueta `exteriorCull:<model>` por entrada del catálogo. Otro cargador ejecuta el mismo bucle con `Wait(0)` todo el tiempo que el jugador esté en el lugar, que es justo lo que hay que evitar.

> **Aún sin verificar:** los nombres de los modelos de fachada de cada agencia están en el `data/mpsecurity.json` de DisDev IPL; no los listamos aquí porque solo son válidos para ese DLC.

## Orden rápido de diagnóstico

1. ¿La build es lo bastante alta? (`GetGameBuildNumber()` en el cliente)
2. ¿El IPL está activo? (`IsIplActive`)
3. ¿Obtienes un interior? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. ¿Es el interior correcto? (`GetInteriorLocationAndNamehash`, compara el hash)
5. ¿Están activados los sets? (`IsInteriorEntitySetActive`)
6. ¿Lo está cambiando otro recurso? (lista de recursos; un solo cargador)

## Errores frecuentes

- **Depurar los sets antes de comprobar que el interior es el correcto.**
- **Suponer que el problema es igual en todos los clientes.** Los clientes Legacy y Enhanced, y los de builds distintas, pueden diferir.
- **"Arreglar" un conflicto cargándolo todo dos veces.** Detén uno de los dos recursos.
- **Silenciar el error en lugar de comprobar la build.** Un pack que falta es un dato de configuración, no un fallo del script.
- **Dejar activada la herramienta de depuración** en producción; la de DisDev IPL está desactivada por defecto y no cuesta nada cuando está apagada.

## Fuentes

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Código fuente de DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Notas de diseño de DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, solo lectura): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
