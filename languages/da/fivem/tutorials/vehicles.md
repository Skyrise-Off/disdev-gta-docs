---
title: "Tilføj køretøjer"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 6
permalink: "/da/fivem/tutorials/vehicles.html"
description: "Brugerdefinerede køretøjer streames af en resource: spillerne downloader dem, når de kommer ind på serveren. Der er to slags:"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tilføj køretøjer

Brugerdefinerede køretøjer streames af en resource: spillerne downloader dem, når de kommer ind på serveren. Der er to slags:

| Slags | Hvad den gør | Filer |
|---|---|---|
| **Add-on** | Tilføjer en ny model med eget spawn-navn ved siden af spillets køretøjer | Modeller i `stream/` **og** meta-filer deklareret med `data_file` |
| **Replace** | Bytter udseendet på en eksisterende spilmodel (samme spawn-navn, for eksempel `police`) | Kun modellerne i `stream/`, navngivet præcis som originalen |

{: .tip }
**Tip:** Foretræk add-ons: de ændrer ikke spillets egne køretøjer, og du kan fjerne dem uden bivirkninger. Før du tilføjer en model, så tjek, at den ikke allerede findes i spillet i vores [køretøjskatalog](../../gta-v/vehicles/catalogue/index.md); en nyere model kan blot kræve en højere [spilbuild](../basics/sv-enforcegamebuild.md).

## 1. Se på de filer, du har modtaget

Et add-on-køretøj leveres som regel med:

| Fil | Rolle |
|---|---|
| `name.yft`, `name_hi.yft` | Model (normal og høj detaljegrad) |
| `name.ytd` | Teksturer |
| `name+hi.ytd` (valgfri) | Teksturer i høj detaljegrad |
| `vehicles.meta` | Modelnavn, handling-navn, klasse, lyde, layout, hjul |
| `carvariations.meta` | Farvekombinationer, malinger, extras, kits |
| `handling.meta` | Køreadfærd (fart, greb, masse) |
| `carcols.meta` (valgfri) | Mod-kits, sirener og lys |
| `vehiclelayouts.meta` (valgfri) | Animationer for sæder og døre på usædvanlige køretøjer |

## 2. Byg resourcen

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
**Bemærk:** Hver fil, der nævnes i `data_file`, skal også stå i `files`, ellers modtager clients den aldrig. Mappen `stream` behøver ingen linje: alt i den streames automatisk.

Til en **replace** behøver resourcen kun `fx_version`, `game` og mappen `stream/` med filer navngivet som originalen (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Start den

```cfg
ensure myvehicle
```

Kør derefter `refresh` og `ensure myvehicle` i konsollen, eller genstart serveren. Opret forbindelse igen for at indlæse den nye model.

## 4. Test spawn

1. Find modelnavnet: værdien `<modelName>` i `vehicles.meta` (ikke filnavnet på en zip).
2. Spawn den med dit frameworks admin-kommando (`/car myvehicle` på ESX, QBCore og Qbox, med admin-rettigheder) eller et lille testscript:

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

3. For at vise et ordentligt navn i stedet for `NULL` eller `CARNOTFOUND` skal du tilføje en tekstpost på clienten: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, hvor nøglen er `<gameName>` fra `vehicles.meta`.

## Fejlfinding

| Problem | Løsning |
|---|---|
| "Model not found" / intet spawner | Mappen er ikke startet, filer ligger uden for `stream/`, forkert modelnavn, eller en spilmodel, der kræver en højere [build](../basics/sv-enforcegamebuild.md). |
| Køretøjet er usynligt, eller teksturer mangler | For store teksturer: se [Streaming og assetgrænser](streaming.md). |
| Kører som en anden bil | `handlingName` i `vehicles.meta` svarer ikke til et `handlingName` i `handling.meta`, eller to resources definerer det samme handling-navn. |
| Navnet viser `NULL` | Tilføj tekstposten (trin 4.3). |
| Spilnedbrud, når bilen dukker op | Ødelagt model eller meta-fil; fjern resources én for én for at finde den, og tjek, at kit-id'erne i `carcols.meta` er unikke. |
| To pakker kæmper om den samme bil | To resources streamer det samme filnavn: behold én. |

## Næste skridt

- [Streaming og assetgrænser](streaming.md).

<small>Kilder: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Set den 2026-12-13.</small>
