---
title: "Voertuigen toevoegen"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 6
permalink: "/nl/fivem/tutorials/vehicles.html"
description: "Custom vehicles are streamed by a resource: players download them when they join. There are two kinds:"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Voertuigen toevoegen

Custom vehicles are streamed by a resource: players download them when they join. There are two kinds:

| Kind | What it does | Files |
|---|---|---|
| **Add-on** | Adds a new model with its own spawn name, next to the game's vehicles | Models in `stream/` **and** meta files declared with `data_file` |
| **Replace** | Swaps the look of an existing game model (same spawn name, for example `police`) | Only the models in `stream/`, named exactly like the original |

{: .tip }
**Tip:** Prefer add-ons: they do not change the game's own vehicles, and you can remove them without side effects. Before you add a model, check it does not already exist in the game in our [vehicle catalogue](../../gta-v/vehicles/catalogue/index.md); a recent model may just need a higher [game build](../basics/sv-enforcegamebuild.md).

## 1. Look at the files you received

An add-on vehicle usually comes with:

| File | Role |
|---|---|
| `name.yft`, `name_hi.yft` | Model (normal and high detail) |
| `name.ytd` | Textures |
| `name+hi.ytd` (optional) | High-detail textures |
| `vehicles.meta` | Model name, handling name, class, sounds, layout, wheels |
| `carvariations.meta` | Colour combinations, liveries, extras, kits |
| `handling.meta` | Driving behaviour (speed, grip, mass) |
| `carcols.meta` (optional) | Mod kits, sirens and lights |
| `vehiclelayouts.meta` (optional) | Seat and door animations of unusual vehicles |

## 2. Build the resource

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
**Opmerking:** Every file named in `data_file` must also be listed in `files`, or clients never receive it. The `stream` folder needs no line: everything in it is streamed automatically.

For a **replace**, the resource only needs `fx_version`, `game` and the `stream/` folder with files named like the original (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Start it

```cfg
ensure myvehicle
```

Then `refresh` and `ensure myvehicle` in the console, or restart the server. Reconnect to load the new model.

## 4. Test the spawn

1. Find the model name: the `<modelName>` value in `vehicles.meta` (not the file name of a zip).
2. Spawn it with your framework's admin command (`/car myvehicle` on ESX, QBCore and Qbox, with admin rights) or a small test script:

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

3. To show a proper name instead of `NULL` or `CARNOTFOUND`, add a text entry on the client: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, where the key is the `<gameName>` of `vehicles.meta`.

## Troubleshooting

| Problem | Fix |
|---|---|
| "Model not found" / nothing spawns | Folder not started, files outside `stream/`, wrong model name, or a game model that needs a higher [build](../basics/sv-enforcegamebuild.md). |
| Vehicle invisible or textures missing | Oversized textures: see [Streaming and asset limits](streaming.md). |
| Drives like another car | `handlingName` in `vehicles.meta` does not match a `handlingName` in `handling.meta`, or two resources define the same handling name. |
| Name shows `NULL` | Add the text entry (step 4.3). |
| Game crash when the car appears | Broken model or meta file; remove resources one by one to find it, and check `carcols.meta` kit IDs are unique. |
| Two packs fight over the same car | Two resources stream the same file name: keep one. |

## Next steps

- [Streaming and asset limits](streaming.md).

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Geraadpleegd op 2026-12-13.</small>
