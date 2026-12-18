---
title: "Dodawanie pojazdów"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 6
permalink: "/pl/fivem/tutorials/vehicles.html"
description: "Własne pojazdy są strumieniowane przez resource: gracze pobierają je przy dołączaniu. Są dwa rodzaje:"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Dodawanie pojazdów

Własne pojazdy są strumieniowane przez resource: gracze pobierają je przy dołączaniu. Są dwa rodzaje:

| Rodzaj | Co robi | Pliki |
|---|---|---|
| **Add-on** | Dodaje nowy model z własną nazwą spawnu obok pojazdów gry | Modele w `stream/` **oraz** pliki meta zadeklarowane przez `data_file` |
| **Replace** | Podmienia wygląd istniejącego modelu gry (ta sama nazwa spawnu, na przykład `police`) | Tylko modele w `stream/`, nazwane dokładnie jak oryginały |

{: .tip }
**Wskazówka:** Wybieraj add-ony: nie zmieniają pojazdów z gry i można je usunąć bez skutków ubocznych. Zanim dodasz model, sprawdź, czy już go nie ma w grze w naszym [katalogu pojazdów](../../gta-v/vehicles/catalogue/index.md); świeży model może wymagać tylko wyższego [buildu gry](../basics/sv-enforcegamebuild.md).

## 1. Obejrzyj otrzymane pliki

Pojazd add-on zwykle zawiera:

| Plik | Rola |
|---|---|
| `name.yft`, `name_hi.yft` | Model (zwykły i wysoka szczegółowość) |
| `name.ytd` | Tekstury |
| `name+hi.ytd` (opcjonalny) | Tekstury wysokiej szczegółowości |
| `vehicles.meta` | Nazwa modelu, nazwa handlingu, klasa, dźwięki, układ, koła |
| `carvariations.meta` | Kombinacje kolorów, malowania, dodatki, zestawy |
| `handling.meta` | Zachowanie podczas jazdy (prędkość, przyczepność, masa) |
| `carcols.meta` (opcjonalny) | Zestawy tuningu, syreny i światła |
| `vehiclelayouts.meta` (opcjonalny) | Animacje siedzeń i drzwi nietypowych pojazdów |

## 2. Zbuduj resource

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
**Informacja:** Każdy plik wymieniony w `data_file` musi być też wpisany w `files`, inaczej klienci nigdy go nie dostaną. Folder `stream` nie potrzebuje żadnej linii: wszystko w nim jest strumieniowane automatycznie.

Dla **replace** resource potrzebuje tylko `fx_version`, `game` i folderu `stream/` z plikami nazwanymi jak oryginały (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Uruchom go

```cfg
ensure myvehicle
```

Potem `refresh` i `ensure myvehicle` w konsoli albo restart serwera. Połącz się ponownie, żeby załadować nowy model.

## 4. Przetestuj spawn

1. Znajdź nazwę modelu: wartość `<modelName>` w `vehicles.meta` (nie nazwa pliku zipa).
2. Zespawnuj go komendą admina swojego frameworka (`/car myvehicle` w ESX, QBCore i Qbox, z uprawnieniami admina) albo małym skryptem testowym:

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

3. Aby zobaczyć właściwą nazwę zamiast `NULL` lub `CARNOTFOUND`, dodaj wpis tekstowy po stronie klienta: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, gdzie klucz to `<gameName>` z `vehicles.meta`.

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| "Model not found" / nic się nie pojawia | Folder nie wystartował, pliki poza `stream/`, zła nazwa modelu albo model gry wymagający wyższego [buildu](../basics/sv-enforcegamebuild.md). |
| Pojazd niewidoczny lub brakuje tekstur | Zbyt duże tekstury: zob. [Streaming i limity zasobów](streaming.md). |
| Jeździ jak inny samochód | `handlingName` w `vehicles.meta` nie zgadza się z żadnym `handlingName` w `handling.meta` albo dwa resource'y definiują tę samą nazwę handlingu. |
| Nazwa pokazuje `NULL` | Dodaj wpis tekstowy (krok 4.3). |
| Crash gry, gdy pojawia się auto | Uszkodzony model lub plik meta; usuwaj resource'y po jednym, żeby go znaleźć, i sprawdź, czy identyfikatory zestawów w `carcols.meta` są unikalne. |
| Dwie paczki walczą o to samo auto | Dwa resource'y strumieniują plik o tej samej nazwie: zostaw jeden. |

## Następne kroki

- [Streaming i limity zasobów](streaming.md).

<small>Źródła: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Sprawdzono 2026-12-13.</small>
