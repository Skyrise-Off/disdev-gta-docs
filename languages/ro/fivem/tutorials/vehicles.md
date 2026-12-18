---
title: "Adăugarea vehiculelor"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 6
permalink: "/ro/fivem/tutorials/vehicles.html"
description: "Vehiculele personalizate sunt transmise prin streaming de o resursă: jucătorii le descarcă când intră. Există două feluri:"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Adăugarea vehiculelor

Vehiculele personalizate sunt transmise prin streaming de o resursă: jucătorii le descarcă când intră. Există două feluri:

| Fel | Ce face | Fișiere |
|---|---|---|
| **Add-on** | Adaugă un model nou, cu propriul nume de spawn, lângă vehiculele jocului | Modele în `stream/` **și** fișiere meta declarate cu `data_file` |
| **Replace** | Schimbă aspectul unui model existent din joc (același nume de spawn, de exemplu `police`) | Doar modelele din `stream/`, numite exact ca originalul |

{: .tip }
**Sfat:** Preferă add-on-urile: nu schimbă vehiculele proprii ale jocului și le poți elimina fără efecte secundare. Înainte să adaugi un model, verifică dacă nu există deja în joc în [catalogul nostru de vehicule](../../gta-v/vehicles/catalogue/index.md); un model recent poate avea nevoie doar de un [build al jocului](../basics/sv-enforcegamebuild.md) mai mare.

## 1. Uită-te la fișierele primite

Un vehicul add-on vine de obicei cu:

| Fișier | Rol |
|---|---|
| `name.yft`, `name_hi.yft` | Model (detaliu normal și ridicat) |
| `name.ytd` | Texturi |
| `name+hi.ytd` (opțional) | Texturi de detaliu ridicat |
| `vehicles.meta` | Numele modelului, numele handling-ului, clasa, sunete, layout, roți |
| `carvariations.meta` | Combinații de culori, livrele, extra, kituri |
| `handling.meta` | Comportament la condus (viteză, aderență, masă) |
| `carcols.meta` (opțional) | Kituri de modificări, sirene și lumini |
| `vehiclelayouts.meta` (opțional) | Animații de scaune și uși ale vehiculelor neobișnuite |

## 2. Construiește resursa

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
**Notă:** Fiecare fișier numit într-un `data_file` trebuie listat și în `files`, altfel clienții nu îl primesc niciodată. Folderul `stream` nu are nevoie de nicio linie: tot ce se află în el este transmis automat.

Pentru un **replace**, resursa are nevoie doar de `fx_version`, `game` și folderul `stream/` cu fișiere numite ca originalul (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Pornește-l

```cfg
ensure myvehicle
```

Apoi `refresh` și `ensure myvehicle` în consolă sau repornește serverul. Reconectează-te ca să încarci modelul nou.

## 4. Testează spawn-ul

1. Găsește numele modelului: valoarea `<modelName>` din `vehicles.meta` (nu numele fișierului unui zip).
2. Fă-l să apară cu comanda de admin a framework-ului tău (`/car myvehicle` pe ESX, QBCore și Qbox, cu drepturi de admin) sau cu un mic script de test:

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

3. Pentru a afișa un nume corect în loc de `NULL` sau `CARNOTFOUND`, adaugă o intrare de text pe client: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, unde cheia este `<gameName>` din `vehicles.meta`.

## Depanare

| Problemă | Remediu |
|---|---|
| „Model not found" / nu apare nimic | Folderul nu este pornit, fișierele sunt în afara `stream/`, numele modelului este greșit sau un model al jocului are nevoie de un [build](../basics/sv-enforcegamebuild.md) mai mare. |
| Vehicul invizibil sau texturi lipsă | Texturi prea mari: vezi [Streaming și limite de asset-uri](streaming.md). |
| Se conduce ca altă mașină | `handlingName` din `vehicles.meta` nu se potrivește cu niciun `handlingName` din `handling.meta` sau două resurse definesc același nume de handling. |
| Numele apare ca `NULL` | Adaugă intrarea de text (pasul 4.3). |
| Crash al jocului când apare mașina | Model sau fișier meta defect; elimină resursele una câte una ca să îl găsești și verifică dacă ID-urile kiturilor din `carcols.meta` sunt unice. |
| Două pachete se bat pe aceeași mașină | Două resurse transmit același nume de fișier: păstrează una. |

## Pașii următori

- [Streaming și limite de asset-uri](streaming.md).

<small>Surse: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Consultat la 2026-12-13.</small>
