---
title: "Rendimiento y buenas prácticas"
parent: "Guía del desarrollador"
grand_parent: "Lugares"
nav_order: 6
permalink: "/es/gta-v/places/guide/performance.html"
description: "Un script de interiores no debería costar nada cuando nadie está cerca de un interior, poco cuando alguien lo está, y dejar el mundo como lo encontró cuando…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Rendimiento y buenas prácticas

Un script de interiores no debería costar nada cuando nadie está cerca de un interior, poco cuando alguien lo está, y dejar el mundo como lo encontró cuando se detiene. Esta página lista las reglas, cada una con el patrón de código que la cumple.

> Los números de abajo salen de los objetivos de diseño propios de DisDev IPL y de un benchmark offline del tick de su watcher, no de una medición publicada en el juego. Las cifras de `resmon` en el juego aún están por tomar (**aún sin verificar**, listado en las notas de diseño de DisDev IPL). Usa `resmon` en tu propio servidor para confirmarlo.

## Las reglas

### 1. Coste cero en reposo

El estado por defecto de un script de interiores es dormido. Un bucle que despierta cada frame para preguntar "¿estoy cerca de algo?" es la causa habitual de un recurso costoso.

- **Nada de `Wait(0)` salvo que se dibuje algo en ese frame.** Dibujar un cartel, hacer culling de una fachada y natives por frame similares son legítimos; las comprobaciones de posición no.
- **Duerme mucho cuando estás lejos.** DisDev IPL duerme 1500 ms cuando ningún interior está dentro de las 9 celdas de la cuadrícula (256 m cada una) alrededor del jugador, y lee solo esas celdas (`client/watcher.lua`). Un benchmark offline de ese tick midió unos 0,006 ms por tick, es decir, unos 0,00 ms en `resmon` (`AUDIT-PERF.md`).
- **Duerme menos solo mientras algo se está cargando**: 250 ms cerca de un interior que el juego no ha terminado de cargar, durante 20 s como máximo, y luego de vuelta a reposo.
- **Ningún bucle cuando no hay nada configurado.** Un hilo de cartel arranca solo si hay un texto de cartel; el hilo de culling existe solo para las entradas que lo necesitan.

### 2. Trabajo por frame solo cuando estás dentro

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Sin esa comprobación, un bucle limitado solo por distancia sigue dibujando mientras el jugador está en la calle dentro del radio (página 4, receta 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Aplica la diferencia, refresca una vez

- Compara el estado objetivo con `IsInteriorEntitySetActive` y cambia solo lo que difiere (página 3).
- Un solo `RefreshInterior(interior)` por lote, y ninguno cuando no cambió nada.
- Agrupa las escrituras del servidor: una escritura de state bag por tick o cada 250 ms como máximo, sin importar cuántos cambios hubo (página 4, receta 2).
- Una llamada que no cambia nada debe volver de inmediato y no publicar nada (la API de DisDev IPL ignora una llamada que no cambia nada; README).

### 4. No cargues lo que el jugador no puede ver

- Mantén las escenas lejanas desactivadas por defecto (North Yankton, la isla de Cayo Perico: `northyankton = false`, `cayoperico = false` en `config.lua`).
- Pide entity sets, tintes y timecycles **solo cuando el jugador está cerca** (los propios IPL se piden pronto y el juego los carga en streaming por distancia; los sets se aplican al acercarse). Este es el diseño de `client/watcher.lua` y `client/apply.lua`.
- Salta los interiores que la build no puede mostrar (página 1). Nunca pidas un pack que falta.

### 5. Descarga y devuelve las cosas

Todo lo que registres debe devolverse al salir o al detener el recurso.

| Lo que tomaste | Cómo devolverlo |
|---|---|
| Un render target | `ReleaseNamedRendertarget(name)`, solo si lo registraste tú, y cuando deja de usarlo su último usuario (página 4) |
| Una scaleform movie | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Un modelo que pediste | `SetModelAsNoLongerNeeded(hash)` |
| Un objeto que creaste | `DeleteObject` / eliminar en `onResourceStop` |
| Un IPL que quitaste (un "estado antiguo") | `RequestIpl(name)` de nuevo cuando tu estado se desactiva (`client/apply.lua`: `removedIpls`) |
| Un IPL que pediste | `RemoveIpl(name)` cuando ya no se quiere, y solo los nombres que tú pediste |
| Un hilo | Una bandera `stop` que lee el hilo; actívala al salir |
| Una bandera de mundo fijada para un lugar | La bandera inversa (la isla y el minimapa del prólogo de DisDev IPL se activan solo mientras el jugador está cerca y se apagan después, `client/specials.lua`) |

Al detener el recurso, deshaz tus cambios (`onResourceStop`): DisDev IPL detiene sus carteles y devuelve lo que cambió (`Watcher.stop`, `Signage.stopAll`).

> **Aún sin verificar:** no está documentado en nuestras fuentes si el propio juego descarga y vuelve a cargar un interior cuando el jugador se va. DisDev IPL asume que puede hacerlo ("the game may unload it") y lo vuelve a aplicar al volver. Haz lo mismo, y no guardes en caché el estado de los entity sets entre visitas.

### 6. Persistencia

El **servidor** es dueño del estado elegido; el **cliente** solo lo muestra.

- Guarda la elección en el servidor: DisDev IPL usa el almacén clave-valor del recurso, una clave por interior modificado, con tamaño acotado (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). No hace falta SQL para un estado pequeño; usa tu base de datos si el estado pertenece a un jugador o a una propiedad.
- Valida lo que lees de vuelta: los ids desconocidos y los valores no válidos se ignoran, las claves erróneas se borran (`Persist.readAll`).
- **No** guardes en cada cambio de una ráfaga. Aplaza el guardado, o guarda solo las claves que difieren del valor por defecto.
- Un cliente nunca decide el estado guardado.

### 7. Sé un buen vecino

- **Un cargador de IPL por servidor** (página 5).
- **No toques IPL que no pediste.** Lleva la cuenta de tu propio conjunto.
- **Ningún archivo del juego en tu recurso.** DisDev IPL no incluye ningún archivo de Rockstar: los IPL, los interiores y los entity sets se cargan por nombre desde el propio juego del jugador.
- **No hagas que las pruebas formen parte del cliente que distribuyes**; mantén la herramienta de depuración apagada por defecto y sin coste cuando está apagada (DisDev IPL: ningún hilo se ejecuta cuando `disdev_ipl_debug` está apagado).
- **Documenta cada nombre que uses** (IPL, set, archetype) con la build que necesita, para que el siguiente desarrollador no tenga que adivinar.

## Medir

- `resmon true` en la consola F8 abre el monitor de recursos (uso `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); necesita el cliente en modo desarrollador). Mira la columna de CPU de tu recurso estando en la calle, en la puerta y dentro.
- Prueba una ráfaga (40 cambios de estilo seguidos) para ver lo que cuestan los cambios, no solo el estado estable. Este es el plan que prescribe la auditoría de rendimiento de DisDev IPL.

> **Aún sin verificar:** el plan de auditoría también usa el comando `profiler` para una vista a nivel de función. Ese comando no está en nuestra documentación local de FiveM, así que no se describe aquí; consulta la documentación oficial antes de añadirlo.

## Errores frecuentes

- **`Wait(0)` para detectar la posición.** Sondea despacio y limita el trabajo por frame.
- **Comprobar cada interior del catálogo en cada tick** en lugar de las celdas alrededor del jugador.
- **Un refresco por set** en lugar de por lote.
- **Recargar el estado completo cada vez que el jugador se mueve.** Aplica la diferencia.
- **Perder un render target, una movie, un modelo o un hilo** cuando el jugador se va o el recurso se detiene.
- **Quitar IPL que no pediste** para "limpiar".
- **Escribir el estado guardado desde el cliente** o guardar en cada pulsación de tecla.
- **Persistir valores que solo existen en tiempo de ejecución** (handles, ids de hilo). Persiste solo nombres y elecciones.

## Fuentes

- Código fuente de DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Notas de diseño de DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
