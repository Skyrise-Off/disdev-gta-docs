---
title: "Přidání vozidel"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 6
permalink: "/cs/fivem/tutorials/vehicles.html"
description: "Vlastní vozidla streamuje resource: hráči si je stahují při připojení. Existují dva druhy:"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Přidání vozidel

Vlastní vozidla streamuje resource: hráči si je stahují při připojení. Existují dva druhy:

| Druh | Co dělá | Soubory |
|---|---|---|
| **Add-on** | Přidá nový model s vlastním spawn názvem vedle vozidel hry | Modely ve `stream/` **a** meta soubory deklarované pomocí `data_file` |
| **Replace** | Změní vzhled existujícího herního modelu (stejný spawn název, například `police`) | Jen modely ve `stream/`, pojmenované přesně jako originál |

{: .tip }
**Tip:** Dávej přednost add-onům: nemění vozidla samotné hry a lze je odebrat bez vedlejších účinků. Než model přidáš, zkontroluj v našem [katalogu vozidel](../../gta-v/vehicles/catalogue/index.md), že ve hře už neexistuje; nedávný model může jen potřebovat vyšší [build hry](../basics/sv-enforcegamebuild.md).

## 1. Prohlédni si soubory, které jsi dostal

Add-on vozidlo obvykle přichází s:

| Soubor | Role |
|---|---|
| `name.yft`, `name_hi.yft` | Model (běžný a s vysokým detailem) |
| `name.ytd` | Textury |
| `name+hi.ytd` (volitelné) | Textury s vysokým detailem |
| `vehicles.meta` | Název modelu, název handlingu, třída, zvuky, rozložení, kola |
| `carvariations.meta` | Kombinace barev, polepy, extras, kity |
| `handling.meta` | Chování při jízdě (rychlost, přilnavost, hmotnost) |
| `carcols.meta` (volitelné) | Mod kity, sirény a světla |
| `vehiclelayouts.meta` (volitelné) | Animace sedadel a dveří neobvyklých vozidel |

## 2. Sestavení resourcu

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
**Poznámka:** Každý soubor uvedený v `data_file` musí být uveden i ve `files`, jinak ho klienti nikdy nedostanou. Složka `stream` žádný řádek nepotřebuje: vše v ní se streamuje automaticky.

U **replace** resource potřebuje jen `fx_version`, `game` a složku `stream/` se soubory pojmenovanými jako originál (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Spuštění

```cfg
ensure myvehicle
```

Pak `refresh` a `ensure myvehicle` v konzoli, nebo restartuj server. Pro načtení nového modelu se znovu připoj.

## 4. Test spawnu

1. Najdi název modelu: hodnota `<modelName>` ve `vehicles.meta` (ne název souboru zipu).
2. Spawni ho admin příkazem svého frameworku (`/car myvehicle` na ESX, QBCore a Qbox, s právy správce) nebo malým testovacím skriptem:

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

3. Aby se místo `NULL` nebo `CARNOTFOUND` zobrazil správný název, přidej na klientu textový záznam: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, kde klíč je `<gameName>` ze `vehicles.meta`.

## Řešení potíží

| Problém | Oprava |
|---|---|
| „Model not found“ / nic se nespawnuje | Složka není spuštěna, soubory jsou mimo `stream/`, špatný název modelu, nebo herní model vyžaduje vyšší [build](../basics/sv-enforcegamebuild.md). |
| Vozidlo neviditelné nebo chybí textury | Příliš velké textury: viz [Streamování a limity assetů](streaming.md). |
| Jede jako jiné auto | `handlingName` ve `vehicles.meta` neodpovídá žádnému `handlingName` v `handling.meta`, nebo dva resourcy definují stejný název handlingu. |
| Název ukazuje `NULL` | Přidej textový záznam (krok 4.3). |
| Pád hry při objevení auta | Rozbitý model nebo meta soubor; odebírej resourcy jeden po druhém, abys ho našel, a zkontroluj, že ID kitů v `carcols.meta` jsou unikátní. |
| Dva balíčky se perou o stejné auto | Dva resourcy streamují stejný název souboru: ponech jeden. |

## Další kroky

- [Streamování a limity assetů](streaming.md).

<small>Zdroje: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Navštíveno 2026-12-13.</small>
