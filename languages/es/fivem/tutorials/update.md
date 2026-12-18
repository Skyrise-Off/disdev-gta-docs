---
title: "Actualizar el servidor"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 11
permalink: "/es/fivem/tutorials/update.html"
description: "Mantener un servidor al día significa tres cosas: el programa del servidor (artifacts, con txAdmin dentro), tus recursos y la build del juego que cargan los…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Actualizar el servidor

Mantener un servidor al día significa tres cosas: el programa del servidor (artifacts, con txAdmin dentro), tus recursos y la build del juego que cargan los jugadores.

## Por qué importa

- Cfx da soporte a un artifact **recommended** hasta seis semanas después del siguiente, y a uno **latest** hasta dos semanas después del siguiente.
- Los servidores desactualizados muestran a los jugadores un aviso de fin de soporte (gris) o de fin de vida (rojo). Los artifacts sin soporte con más de tres meses ya no permiten unirse desde el navegador de servidores.

## 1. Actualiza los artifacts (y txAdmin)

txAdmin viene dentro de FXServer: actualizar los artifacts actualiza también txAdmin.

1. Anuncia un reinicio y detén el servidor (txAdmin → *Stop*).
2. Haz una **copia de seguridad** de la carpeta de artifacts (`server/`), de tu `txData/` y de tu base de datos.
3. Descarga la nueva build **Latest Recommended** ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) o [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Borra el **contenido** de `server/` y extrae dentro la nueva build. En Linux: `rm -rf alpine run.sh` en esa carpeta y luego `tar xf fx.tar.xz`.
5. Arranca el servidor como antes y comprueba la consola y la versión que muestra txAdmin.

{: .warning }
**Atención:** Sustituye solo la carpeta de artifacts. Tus recursos, `server.cfg` y los datos de txAdmin están en `txData/` (o en tu carpeta de server-data) y no deben borrarse.

{: .tip }
**Consejo:** Prueba primero un artifact nuevo en una copia de pruebas, sobre todo si es un *Latest Optional*. Si algo se rompe, vuelve a poner la copia de seguridad de `server/`: volver atrás es solo cambiar carpetas.

## 2. Actualiza tus recursos

1. Lee el changelog o las notas de la versión de cada recurso antes de actualizar: busca **cambios incompatibles**, nuevas dependencias y migraciones de SQL.
2. Mantén tus propios cambios fuera de los archivos originales cuando puedas (archivos de configuración, archivos `editable`), para que una actualización no los sobrescriba.
3. Sustituye la carpeta por la nueva release, conserva tu configuración y ejecuta la migración de SQL si la hay.
4. Actualiza primero el núcleo, en orden: oxmysql → ox_lib → framework → ox_inventory/ox_target → el resto.
5. Reinicia el servidor y lee la consola.

{: .note }
**Nota:** Los recursos instalados con Git se pueden actualizar con `git pull` en su carpeta; comprueba antes si hay conflictos con tus ediciones locales.

## 3. Elige la build del juego

La build del juego decide qué contenido de DLC (vehículos, ropa, interiores) existe en tu servidor. Solo se lee en el arranque:

```cfg
sv_enforceGameBuild 3889
```

1. Comprueba que tus recursos admiten la build que quieres (los mapas y los packs de ropa suelen indicar un mínimo).
2. Cambia la línea, reinicia todo el servidor y conéctate una vez: los jugadores cambian de build automáticamente.
3. Tras un cambio de build, comprueba la ropa add-on y todo lo que guarde índices de ropa.

Todas las builds, alias y lo que añade cada una: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Resolución de problemas

| Problema | Solución |
|---|---|
| El servidor no arranca tras una actualización | Restaura la carpeta `server/` anterior y luego actualiza el recurso que falla (a menudo uno antiguo que usa una función eliminada). |
| txAdmin pide configurarse de nuevo | Borraste `txData/` o cambiaste su ubicación: restáurala o arranca con el mismo `txDataPath`. |
| Errores de SQL tras actualizar un recurso | No se ejecutó una migración: aplica la actualización de SQL del recurso. |
| Los vehículos de DLC nuevos no aparecen | La build del juego es demasiado baja: sube `sv_enforceGameBuild`. |
| Los jugadores ven un aviso de fin de vida | Los artifacts son demasiado antiguos: actualízalos (paso 1). |

<small>Fuentes: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Consultado el 2026-12-13.</small>
