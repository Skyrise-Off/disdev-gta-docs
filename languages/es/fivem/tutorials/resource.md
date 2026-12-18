---
title: "Instalar un recurso"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 5
permalink: "/es/fivem/tutorials/resource.html"
description: "Un recurso es una carpeta con un fxmanifest.lua (ver Estructura de un recurso). Instalar uno significa: poner la carpeta en el sitio correcto, arrancarlo…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalar un recurso

Un recurso es una carpeta con un `fxmanifest.lua` (ver [Estructura de un recurso](../basics/resource-structure.md)). Instalar uno significa: poner la carpeta en el sitio correcto, arrancarlo después de lo que necesita y leer la consola.

## 1. Pon la carpeta en su sitio

1. Descarga el recurso. Coge el zip de una **release** cuando el autor la publique: el código fuente del repositorio puede necesitar compilarse (NUI) o ser más reciente que la documentación.
2. Extráelo. La carpeta que contiene `fxmanifest.lua` es el recurso; su nombre es el nombre del recurso.
3. Renombra la carpeta si hace falta: `mything-main` debe pasar a `mything` cuando el README u otros recursos se refieran a `mything`.
4. Muévela a `resources/`, opcionalmente dentro de una carpeta de categoría entre corchetes:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Atención:** No anides la carpeta dos veces (`resources/mything/mything/fxmanifest.lua`): el servidor no ve entonces ningún manifiesto y el recurso no existe.

## 2. Lee las dependencias

Abre `fxmanifest.lua` y el README. Busca:

- `dependencies { ... }` o `dependency '...'`: recursos que deben ejecutarse antes (`ox_lib`, `oxmysql`, un framework);
- `'@ox_lib/init.lua'` o `'@oxmysql/lib/MySQL.lua'` en las listas de scripts: es lo mismo;
- un archivo `.sql` que importar ([Configurar la base de datos](database.md), paso 4);
- objetos que añadir a tu inventario, un `config.lua` que rellenar.

## 3. Añádelo a server.cfg

Añade una línea `ensure` **después** de sus dependencias:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` arranca todos los recursos de una carpeta de categoría, en orden alfabético. Nombra uno por uno los recursos que dependen entre sí cuando el orden importe.

## 4. Arráncalo sin reiniciar todo

En la consola del servidor o en la *Live Console* de txAdmin:

```cfg
refresh
ensure mything
```

`refresh` hace que el servidor lea manifiestos nuevos o modificados; `ensure` arranca el recurso, o lo reinicia si ya está en marcha (`restart mything` hace lo mismo con uno en marcha, `stop mything` lo detiene).

{: .tip }
**Consejo:** Cambiar `fxmanifest.lua`, añadir archivos o assets de streaming requiere `refresh` y luego reiniciar el recurso. Puede que los jugadores tengan que volver a conectarse para ver los modelos nuevos en streaming.

## 5. Lee los errores

- **Consola del servidor** (o txAdmin): errores de los scripts del servidor, errores de SQL, dependencias que faltan.
- **Consola del cliente**: pulsa **F8** en el juego para ver los errores de los scripts del cliente y de NUI.
- Los errores nombran el archivo y la línea: `@mything/client/main.lua:42: attempt to index a nil value`.

## Resolución de problemas

| Mensaje de la consola | Significado | Solución |
|---|---|---|
| `Couldn't find resource mything` | No hay ninguna carpeta con un `fxmanifest.lua` con ese nombre | Comprueba el nombre de la carpeta y el anidamiento, y luego `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Falta una dependencia o no está arrancada | Instálala y ponle `ensure` antes. |
| `attempt to index a nil value (global 'ESX')` (o `QBCore`, `lib`) | El framework u ox_lib se cargó después del recurso, o no está declarado en su manifiesto | Corrige el orden de arranque; comprueba que el recurso está hecho para tu framework. |
| `No such export ... in resource ...` | Nombre de recurso o versión incorrectos | Instala la versión que pide el README. |
| `Table ... doesn't exist` | No se importó el SQL | Importa el `.sql` del recurso. |
| NUI se queda en blanco | Los archivos de NUI no están compilados o faltan en `files` | Usa el zip de la release, no el código fuente sin procesar. |

## Siguientes pasos

- Añade [vehículos](vehicles.md), [mapas](maps.md) o [ropa](clothing.md).

<small>Fuentes: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Consultado el 2026-12-13.</small>
