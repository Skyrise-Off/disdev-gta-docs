---
title: "Instalar un framework"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 4
permalink: "/es/fivem/tutorials/framework.html"
description: "Un framework da a tu servidor personajes, trabajos, dinero y objetos. Elige uno por servidor: ESX Legacy, QBCore o Qbox (comparados en Comparativa de…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalar un framework

Un framework da a tu servidor personajes, trabajos, dinero y objetos. Elige **uno** por servidor: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) o [Qbox](../frameworks/qbox.md) (comparados en [Comparativa de frameworks](../frameworks/comparison.md)). La forma más rápida y segura es una receta de txAdmin.

## Antes de empezar

- Un servidor con txAdmin ([Windows](install-windows.md) o [Linux](install-linux.md)).
- Una base de datos MariaDB y un usuario ([Configurar la base de datos](database.md)).
- Tu clave de licencia del [Cfx Portal](https://portal.cfx.re/).

## 1. Con una receta de txAdmin (recomendado)

1. Inicia un nuevo perfil de servidor en txAdmin (primer arranque, o *Settings* → *Master Actions* → reset, en una instalación nueva).
2. Elige **Popular Recipes** y el framework: *ESX Legacy*, *QBCore Framework* o *QBox Framework*.
3. Mantén la carpeta de datos sugerida y abre el **Recipe Deployer**.
4. Pega la clave de licencia. Abre las opciones de la base de datos: host `localhost`, puerto `3306`, tu usuario de la base de datos, la contraseña y el nombre de la base de datos.
5. Haz clic en **Run Recipe**. La receta descarga los recursos, importa el SQL y escribe `server.cfg`.
6. Lee el `server.cfg` generado, guarda una copia y luego **Save & Run Server**.
7. En QBCore, deja que termine el primer arranque: instala paquetes de Node (yarn) una sola vez.

{: .tip }
**Consejo:** Una receta da un conjunto coherente de versiones que arrancan en el orden correcto. Reconstruir lo mismo a mano es la principal fuente de preguntas del tipo "no arranca".

## 2. A mano

Descarga las últimas releases de GitHub (no el botón verde *Code* cuando existe una release), ponlas en `resources/`, importa los archivos SQL y arráncalas en este orden.

**ESX Legacy** (importa `es_extended.sql` y luego el SQL de cada addon):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (importa `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (hacen falta OneSync y versiones recientes de ox_lib y ox_inventory):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Atención:** El framework debe arrancar antes que cualquier recurso que lo use, y oxmysql antes que el framework. Un recurso arrancado demasiado pronto falla con errores como `attempt to index a nil value (global 'ESX')`.

## 3. Los recursos ox

La mayoría de los scripts modernos dependen de los recursos de Overextended, sea cual sea el framework (detalles en [Recursos](../resources.md) y [Librerías](../libraries.md)):

| Recurso | Qué hace | Nota |
|---|---|---|
| `ox_lib` | Librería compartida de interfaz y utilidades (menús, notificaciones, callbacks, zonas) | Cárgala en un manifiesto con `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Acceso a la base de datos | Arranca el primero, necesita `mysql_connection_string` |
| `ox_inventory` | Inventario por ranuras, objetos, tiendas, alijos | Los objetos están en `ox_inventory/data/items.lua`; arranca justo después del framework |
| `ox_target` | Interacción de "tercer ojo" | Arranca antes de los scripts que añaden targets |

## 4. Comprobación

1. Vigila la consola durante el arranque: cada línea de recurso debe terminar sin errores en rojo.
2. Conéctate, crea un personaje y abre el inventario.
3. Dótate de permisos de administrador con ACE (ver [Seguridad básica](security.md)).

## Resolución de problemas

| Problema | Solución |
|---|---|
| La receta falla al descargar | Límite de peticiones de GitHub o problema de red: ejecútala de nuevo un poco más tarde. |
| `Table 'fivem.users' doesn't exist` (ESX) o `players` (QBCore) | El SQL del framework no se importó en la base de datos correcta. |
| Qbox se niega a arrancar | OneSync desactivado, `inventory:framework` sin definir, o ox_lib/ox_inventory demasiado antiguos. |
| El inventario está vacío o faltan objetos | ox_inventory arrancó antes que el framework, o el objeto no está definido en `items.lua`. |
| Pantalla negra al crear el personaje | Hay mezclado un recurso de skin o de multipersonaje de otro framework: usa el conjunto de la receta. |

## Siguientes pasos

- [Instalar un recurso](resource.md).

<small>Fuentes: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Consultado el 2026-12-13.</small>
