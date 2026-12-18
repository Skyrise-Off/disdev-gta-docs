---
title: "Fahrzeuge hinzufügen"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 6
permalink: "/de/fivem/tutorials/vehicles.html"
description: "Eigene Fahrzeuge werden von einer Resource gestreamt: Spieler laden sie beim Beitritt herunter. Es gibt zwei Arten:"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Fahrzeuge hinzufügen

Eigene Fahrzeuge werden von einer Resource gestreamt: Spieler laden sie beim Beitritt herunter. Es gibt zwei Arten:

| Art | Was sie tut | Dateien |
|---|---|---|
| **Add-on** | Fügt ein neues Modell mit eigenem Spawn-Namen neben den Fahrzeugen des Spiels hinzu | Modelle in `stream/` **und** mit `data_file` deklarierte Meta-Dateien |
| **Replace** | Tauscht das Aussehen eines vorhandenen Spielmodells aus (derselbe Spawn-Name, zum Beispiel `police`) | Nur die Modelle in `stream/`, genau wie das Original benannt |

{: .tip }
**Tipp:** Bevorzuge Add-ons: Sie verändern die Fahrzeuge des Spiels nicht, und du kannst sie ohne Nebenwirkungen entfernen. Prüfe, bevor du ein Modell hinzufügst, in unserem [Fahrzeugkatalog](../../gta-v/vehicles/catalogue/index.md), dass es nicht schon im Spiel existiert; ein neueres Modell braucht vielleicht nur einen höheren [Game-Build](../basics/sv-enforcegamebuild.md).

## 1. Die erhaltenen Dateien ansehen

Ein Add-on-Fahrzeug kommt meist mit:

| Datei | Rolle |
|---|---|
| `name.yft`, `name_hi.yft` | Modell (normal und hohe Detailstufe) |
| `name.ytd` | Texturen |
| `name+hi.ytd` (optional) | Texturen mit hoher Detailstufe |
| `vehicles.meta` | Modellname, Handling-Name, Klasse, Sounds, Layout, Räder |
| `carvariations.meta` | Farbkombinationen, Lackierungen, Extras, Kits |
| `handling.meta` | Fahrverhalten (Geschwindigkeit, Grip, Masse) |
| `carcols.meta` (optional) | Mod-Kits, Sirenen und Lichter |
| `vehiclelayouts.meta` (optional) | Sitz- und Türanimationen ungewöhnlicher Fahrzeuge |

## 2. Die Resource bauen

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
**Hinweis:** Jede in `data_file` genannte Datei muss auch in `files` aufgeführt sein, sonst erhalten die Clients sie nie. Der Ordner `stream` braucht keine Zeile: Alles darin wird automatisch gestreamt.

Für ein **Replace** braucht die Resource nur `fx_version`, `game` und den Ordner `stream/` mit Dateien, die wie das Original benannt sind (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Starten

```cfg
ensure myvehicle
```

Dann `refresh` und `ensure myvehicle` in der Konsole oder den Server neu starten. Verbinde dich neu, um das neue Modell zu laden.

## 4. Den Spawn testen

1. Finde den Modellnamen: den Wert `<modelName>` in `vehicles.meta` (nicht den Dateinamen eines Zips).
2. Spawne es mit dem Admin-Befehl deines Frameworks (`/car myvehicle` unter ESX, QBCore und Qbox, mit Admin-Rechten) oder einem kleinen Test-Script:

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

3. Um statt `NULL` oder `CARNOTFOUND` einen richtigen Namen anzuzeigen, füge auf dem Client einen Texteintrag hinzu: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, wobei der Schlüssel der `<gameName>` aus `vehicles.meta` ist.

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| „Model not found“ / nichts spawnt | Ordner nicht gestartet, Dateien außerhalb von `stream/`, falscher Modellname oder ein Spielmodell, das einen höheren [Build](../basics/sv-enforcegamebuild.md) braucht. |
| Fahrzeug unsichtbar oder Texturen fehlen | Überdimensionierte Texturen: siehe [Streaming und Asset-Limits](streaming.md). |
| Fährt sich wie ein anderes Auto | Der `handlingName` in `vehicles.meta` passt zu keinem `handlingName` in `handling.meta`, oder zwei Resources definieren denselben Handling-Namen. |
| Name zeigt `NULL` | Texteintrag hinzufügen (Schritt 4.3). |
| Spielabsturz, wenn das Auto erscheint | Defektes Modell oder defekte Meta-Datei; Resources einzeln entfernen, um sie zu finden, und prüfen, dass die Kit-IDs in `carcols.meta` eindeutig sind. |
| Zwei Packs streiten um dasselbe Auto | Zwei Resources streamen denselben Dateinamen: Behalte eine. |

## Nächste Schritte

- [Streaming und Asset-Limits](streaming.md).

<small>Quellen: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Abgerufen am 2026-12-13.</small>
