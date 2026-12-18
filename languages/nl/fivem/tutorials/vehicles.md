---
title: "Voertuigen toevoegen"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 6
permalink: "/nl/fivem/tutorials/vehicles.html"
description: "Eigen voertuigen worden door een resource gestreamd: spelers downloaden ze als ze joinen. Er zijn twee soorten:"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Voertuigen toevoegen

Eigen voertuigen worden door een resource gestreamd: spelers downloaden ze als ze joinen. Er zijn twee soorten:

| Soort | Wat het doet | Bestanden |
|---|---|---|
| **Add-on** | Voegt een nieuw model met een eigen spawnnaam toe naast de voertuigen van de game | Modellen in `stream/` **en** metabestanden gedeclareerd met `data_file` |
| **Replace** | Verwisselt het uiterlijk van een bestaand gamemodel (dezelfde spawnnaam, bijvoorbeeld `police`) | Alleen de modellen in `stream/`, precies zo genoemd als het origineel |

{: .tip }
**Tip:** Kies liever add-ons: ze veranderen de eigen voertuigen van de game niet en je kunt ze zonder bijwerkingen verwijderen. Controleer voordat je een model toevoegt of het niet al in de game bestaat in onze [voertuigcatalogus](../../gta-v/vehicles/catalogue/index.md); een recent model heeft misschien alleen een hogere [gamebuild](../basics/sv-enforcegamebuild.md) nodig.

## 1. Bekijk de bestanden die je hebt gekregen

Een add-onvoertuig komt meestal met:

| Bestand | Rol |
|---|---|
| `name.yft`, `name_hi.yft` | Model (normaal en hoog detail) |
| `name.ytd` | Texturen |
| `name+hi.ytd` (optioneel) | Texturen met hoog detail |
| `vehicles.meta` | Modelnaam, handlingnaam, klasse, geluiden, indeling, wielen |
| `carvariations.meta` | Kleurcombinaties, liveries, extra's, kits |
| `handling.meta` | Rijgedrag (snelheid, grip, massa) |
| `carcols.meta` (optioneel) | Modkits, sirenes en lichten |
| `vehiclelayouts.meta` (optioneel) | Zit- en deuranimaties van ongewone voertuigen |

## 2. De resource bouwen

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
**Opmerking:** Elk bestand dat in `data_file` staat, moet ook in `files` staan, anders ontvangen clients het nooit. De map `stream` heeft geen regel nodig: alles erin wordt automatisch gestreamd.

Voor een **replace** heeft de resource alleen `fx_version`, `game` en de map `stream/` nodig, met bestanden die zo heten als het origineel (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Hem starten

```cfg
ensure myvehicle
```

Doe daarna `refresh` en `ensure myvehicle` in de console, of herstart de server. Verbind opnieuw om het nieuwe model te laden.

## 4. De spawn testen

1. Zoek de modelnaam: de waarde van `<modelName>` in `vehicles.meta` (niet de bestandsnaam van een zip).
2. Spawn hem met het admincommando van je framework (`/car myvehicle` op ESX, QBCore en Qbox, met adminrechten) of een klein testscript:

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

3. Om een nette naam te tonen in plaats van `NULL` of `CARNOTFOUND`, voeg je aan de clientkant een tekstvermelding toe: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, waarbij de key de `<gameName>` uit `vehicles.meta` is.

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| "Model not found" / er spawnt niets | Map niet gestart, bestanden buiten `stream/`, verkeerde modelnaam, of een gamemodel dat een hogere [build](../basics/sv-enforcegamebuild.md) nodig heeft. |
| Voertuig onzichtbaar of texturen ontbreken | Te grote texturen: zie [Streaming en assetlimieten](streaming.md). |
| Rijdt als een andere auto | `handlingName` in `vehicles.meta` komt niet overeen met een `handlingName` in `handling.meta`, of twee resources definiëren dezelfde handlingnaam. |
| Naam toont `NULL` | Voeg de tekstvermelding toe (stap 4.3). |
| Gamecrash als de auto verschijnt | Kapot model- of metabestand; verwijder resources een voor een om het te vinden en controleer of de kit-id's in `carcols.meta` uniek zijn. |
| Twee packs vechten om dezelfde auto | Twee resources streamen dezelfde bestandsnaam: houd er één. |

## Volgende stappen

- [Streaming en assetlimieten](streaming.md).

<small>Bronnen: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Geraadpleegd op 2026-12-13.</small>
