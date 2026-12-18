---
title: "Añadir vehículos"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 6
permalink: "/es/fivem/tutorials/vehicles.html"
description: "Los vehículos personalizados se cargan en streaming desde un recurso: los jugadores los descargan al entrar. Hay dos tipos:"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Añadir vehículos

Los vehículos personalizados se cargan en streaming desde un recurso: los jugadores los descargan al entrar. Hay dos tipos:

| Tipo | Qué hace | Archivos |
|---|---|---|
| **Add-on** | Añade un modelo nuevo con su propio nombre de spawn, junto a los vehículos del juego | Modelos en `stream/` **y** archivos meta declarados con `data_file` |
| **Replace** | Cambia el aspecto de un modelo existente del juego (mismo nombre de spawn, por ejemplo `police`) | Solo los modelos en `stream/`, con exactamente el mismo nombre que el original |

{: .tip }
**Consejo:** Prefiere los add-on: no cambian los vehículos propios del juego y puedes quitarlos sin efectos secundarios. Antes de añadir un modelo, comprueba que no exista ya en el juego en nuestro [catálogo de vehículos](../../gta-v/vehicles/catalogue/index.md); un modelo reciente puede necesitar solo una [build del juego](../basics/sv-enforcegamebuild.md) más alta.

## 1. Mira los archivos que recibiste

Un vehículo add-on suele venir con:

| Archivo | Función |
|---|---|
| `name.yft`, `name_hi.yft` | Modelo (detalle normal y alto) |
| `name.ytd` | Texturas |
| `name+hi.ytd` (opcional) | Texturas de alto detalle |
| `vehicles.meta` | Nombre del modelo, nombre del handling, clase, sonidos, disposición, ruedas |
| `carvariations.meta` | Combinaciones de color, librés, extras, kits |
| `handling.meta` | Comportamiento de conducción (velocidad, agarre, masa) |
| `carcols.meta` (opcional) | Kits de modificación, sirenas y luces |
| `vehiclelayouts.meta` (opcional) | Animaciones de asientos y puertas de vehículos poco comunes |

## 2. Crea el recurso

```text
resources/[vehicles]/myvehicle/
├── fxmanifest.lua
├── stream/
│   ├── myvehicle.yft
│   ├── myvehicle_hi.yft
│   └── myvehicle.ytd
└── data/
    ├── vehicles.meta
    ├── carvariations.meta
    ├── handling.meta
    └── carcols.meta
```

`fxmanifest.lua`:

```lua
fx_version 'cerulean'
game 'gta5'

files {
  'data/vehicles.meta',
  'data/carvariations.meta',
  'data/handling.meta',
  'data/carcols.meta',
}

data_file 'HANDLING_FILE' 'data/handling.meta'
data_file 'VEHICLE_METADATA_FILE' 'data/vehicles.meta'
data_file 'CARCOLS_FILE' 'data/carcols.meta'
data_file 'VEHICLE_VARIATION_FILE' 'data/carvariations.meta'
-- data_file 'VEHICLE_LAYOUTS_FILE' 'data/vehiclelayouts.meta'
```

{: .note }
**Nota:** Cada archivo que se nombra en `data_file` debe aparecer también en `files`, o los clientes nunca lo reciben. La carpeta `stream` no necesita ninguna línea: todo lo que contiene se carga en streaming automáticamente.

Para un **replace**, el recurso solo necesita `fx_version`, `game` y la carpeta `stream/` con archivos con el mismo nombre que los originales (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Arráncalo

```cfg
ensure myvehicle
```

Después, `refresh` y `ensure myvehicle` en la consola, o reinicia el servidor. Vuelve a conectarte para cargar el modelo nuevo.

## 4. Prueba el spawn

1. Busca el nombre del modelo: el valor de `<modelName>` en `vehicles.meta` (no el nombre de archivo de un zip).
2. Haz que aparezca con el comando de administración de tu framework (`/car myvehicle` en ESX, QBCore y Qbox, con permisos de administrador) o con un pequeño script de prueba:

```lua
RegisterCommand('testveh', function(_, args)
  local model = joaat(args[1] or 'myvehicle')
  if not IsModelInCdimage(model) or not IsModelAVehicle(model) then
    return print('Model not found: check the stream folder, the manifest and the game build')
  end
  RequestModel(model)
  while not HasModelLoaded(model) do Wait(0) end
  local ped = PlayerPedId()
  local veh = CreateVehicle(model, GetEntityCoords(ped), GetEntityHeading(ped), true, false)
  SetPedIntoVehicle(ped, veh, -1)
  SetModelAsNoLongerNeeded(model)
end, false)
```

3. Para mostrar un nombre correcto en lugar de `NULL` o `CARNOTFOUND`, añade una entrada de texto en el cliente: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, donde la clave es el `<gameName>` de `vehicles.meta`.

## Resolución de problemas

| Problema | Solución |
|---|---|
| "Model not found" / no aparece nada | La carpeta no está arrancada, los archivos están fuera de `stream/`, el nombre del modelo es incorrecto, o un modelo del juego necesita una [build](../basics/sv-enforcegamebuild.md) más alta. |
| Vehículo invisible o faltan texturas | Texturas demasiado grandes: ver [Streaming y límites de assets](streaming.md). |
| Se conduce como otro coche | El `handlingName` de `vehicles.meta` no coincide con ningún `handlingName` de `handling.meta`, o dos recursos definen el mismo nombre de handling. |
| El nombre muestra `NULL` | Añade la entrada de texto (paso 4.3). |
| Crash del juego cuando aparece el coche | Modelo o archivo meta roto; quita recursos uno por uno para encontrarlo y comprueba que los IDs de kit de `carcols.meta` sean únicos. |
| Dos packs se pelean por el mismo coche | Dos recursos cargan en streaming el mismo nombre de archivo: quédate con uno. |

## Siguientes pasos

- [Streaming y límites de assets](streaming.md).

<small>Fuentes: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Consultado el 2026-12-13.</small>
