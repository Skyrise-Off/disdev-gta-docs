---
title: "Lägg till fordon"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 6
permalink: "/sv/fivem/tutorials/vehicles.html"
description: "Egna fordon streamas av en resource: spelare laddar ner dem när de ansluter. Det finns två slag:"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Lägg till fordon

Egna fordon streamas av en resource: spelare laddar ner dem när de ansluter. Det finns två slag:

| Slag | Vad det gör | Filer |
|---|---|---|
| **Add-on** | Lägger till en ny modell med eget spawn-namn, bredvid spelets fordon | Modeller i `stream/` **och** meta-filer som deklareras med `data_file` |
| **Replace** | Byter utseende på en befintlig spelmodell (samma spawn-namn, till exempel `police`) | Bara modellerna i `stream/`, med exakt samma namn som originalen |

{: .tip }
**Tips:** Föredra add-ons: de ändrar inte spelets egna fordon, och du kan ta bort dem utan bieffekter. Innan du lägger till en modell, kontrollera att den inte redan finns i spelet i vår [fordonskatalog](../../gta-v/vehicles/catalogue/index.md); en nyare modell kanske bara behöver ett högre [spelbygge](../basics/sv-enforcegamebuild.md).

## 1. Titta på filerna du fick

Ett add-on-fordon kommer vanligtvis med:

| Fil | Roll |
|---|---|
| `name.yft`, `name_hi.yft` | Modell (normal och hög detaljnivå) |
| `name.ytd` | Texturer |
| `name+hi.ytd` (valfri) | Högdetaljerade texturer |
| `vehicles.meta` | Modellnamn, handlingnamn, klass, ljud, layout, hjul |
| `carvariations.meta` | Färgkombinationer, liveries, extras, kit |
| `handling.meta` | Köregenskaper (fart, grepp, massa) |
| `carcols.meta` (valfri) | Moddningskit, sirener och ljus |
| `vehiclelayouts.meta` (valfri) | Sits- och dörranimationer för ovanliga fordon |

## 2. Bygg resourcen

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
**Obs:** Varje fil som nämns i `data_file` måste också listas i `files`, annars får klienterna den aldrig. Mappen `stream` behöver ingen rad: allt i den streamas automatiskt.

För en **replace** behöver resourcen bara `fx_version`, `game` och mappen `stream/` med filer som heter som originalen (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Starta den

```cfg
ensure myvehicle
```

Kör sedan `refresh` och `ensure myvehicle` i konsolen, eller starta om servern. Anslut på nytt för att ladda den nya modellen.

## 4. Testa spawn

1. Hitta modellnamnet: värdet `<modelName>` i `vehicles.meta` (inte filnamnet på en zip).
2. Spawna den med ditt frameworks admin-kommando (`/car myvehicle` på ESX, QBCore och Qbox, med adminrättigheter) eller ett litet testskript:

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

3. För att visa ett riktigt namn i stället för `NULL` eller `CARNOTFOUND`, lägg till en textpost på klienten: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, där nyckeln är `<gameName>` i `vehicles.meta`.

## Felsökning

| Problem | Åtgärd |
|---|---|
| "Model not found" / ingenting spawnar | Mappen är inte startad, filerna ligger utanför `stream/`, fel modellnamn, eller en spelmodell som kräver ett högre [bygge](../basics/sv-enforcegamebuild.md). |
| Fordonet är osynligt eller texturer saknas | För stora texturer: se [Streaming och assetgränser](streaming.md). |
| Kör som en annan bil | `handlingName` i `vehicles.meta` matchar inget `handlingName` i `handling.meta`, eller två resources definierar samma handlingnamn. |
| Namnet visas som `NULL` | Lägg till textposten (steg 4.3). |
| Spelet kraschar när bilen dyker upp | Trasig modell eller meta-fil; ta bort resources en och en för att hitta den, och kontrollera att kit-ID:n i `carcols.meta` är unika. |
| Två paket slåss om samma bil | Två resources streamar samma filnamn: behåll en. |

## Nästa steg

- [Streaming och assetgränser](streaming.md).

<small>Källor: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Hämtad 2026-12-13.</small>
