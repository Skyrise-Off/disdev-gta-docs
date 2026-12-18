---
title: "Aggiungere veicoli"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 6
permalink: "/it/fivem/tutorials/vehicles.html"
description: "I veicoli personalizzati vengono caricati in streaming da una resource: i giocatori li scaricano quando entrano. Ce ne sono di due tipi:"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Aggiungere veicoli

I veicoli personalizzati vengono caricati in streaming da una resource: i giocatori li scaricano quando entrano. Ce ne sono di due tipi:

| Tipo | Cosa fa | File |
|---|---|---|
| **Add-on** | Aggiunge un nuovo modello con un proprio nome di spawn, accanto ai veicoli del gioco | Modelli in `stream/` **e** file meta dichiarati con `data_file` |
| **Replace** | Cambia l'aspetto di un modello esistente del gioco (stesso nome di spawn, per esempio `police`) | Solo i modelli in `stream/`, con lo stesso nome esatto dell'originale |

{: .tip }
**Consiglio:** Preferisci gli add-on: non cambiano i veicoli del gioco e puoi rimuoverli senza effetti collaterali. Prima di aggiungere un modello, controlla che non esista già nel gioco nel nostro [catalogo dei veicoli](../../gta-v/vehicles/catalogue/index.md); un modello recente potrebbe richiedere solo una [build del gioco](../basics/sv-enforcegamebuild.md) più alta.

## 1. Guarda i file che hai ricevuto

Un veicolo add-on di solito arriva con:

| File | Ruolo |
|---|---|
| `name.yft`, `name_hi.yft` | Modello (dettaglio normale e alto) |
| `name.ytd` | Texture |
| `name+hi.ytd` (facoltativo) | Texture ad alto dettaglio |
| `vehicles.meta` | Nome del modello, nome della maneggevolezza, classe, suoni, layout, ruote |
| `carvariations.meta` | Combinazioni di colore, livree, extra, kit |
| `handling.meta` | Comportamento di guida (velocità, aderenza, massa) |
| `carcols.meta` (facoltativo) | Kit di modifica, sirene e luci |
| `vehiclelayouts.meta` (facoltativo) | Animazioni di sedili e portiere di veicoli insoliti |

## 2. Costruisci la resource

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
**Nota:** Ogni file indicato in `data_file` deve essere elencato anche in `files`, altrimenti i client non lo ricevono mai. La cartella `stream` non richiede alcuna riga: tutto ciò che contiene viene caricato in streaming automaticamente.

Per un **replace**, alla resource servono solo `fx_version`, `game` e la cartella `stream/` con file con lo stesso nome dell'originale (`police.yft`, `police_hi.yft`, `police.ytd`).

## 3. Avviala

```cfg
ensure myvehicle
```

Poi `refresh` e `ensure myvehicle` nella console, oppure riavvia il server. Riconnettiti per caricare il nuovo modello.

## 4. Prova lo spawn

1. Trova il nome del modello: il valore `<modelName>` in `vehicles.meta` (non il nome del file di uno zip).
2. Fallo comparire con il comando admin del tuo framework (`/car myvehicle` su ESX, QBCore e Qbox, con permessi admin) oppure con un piccolo script di prova:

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

3. Per mostrare un nome corretto invece di `NULL` o `CARNOTFOUND`, aggiungi una voce di testo sul client: `AddTextEntry('MYVEHICLE', 'My Vehicle')`, dove la chiave è il `<gameName>` di `vehicles.meta`.

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| "Model not found" / non compare nulla | Cartella non avviata, file fuori da `stream/`, nome del modello sbagliato, o un modello del gioco che richiede una [build](../basics/sv-enforcegamebuild.md) più alta. |
| Veicolo invisibile o texture mancanti | Texture sovradimensionate: vedi [Streaming e limiti degli asset](streaming.md). |
| Si guida come un'altra auto | Il `handlingName` in `vehicles.meta` non corrisponde a un `handlingName` in `handling.meta`, oppure due resource definiscono lo stesso nome di handling. |
| Il nome mostra `NULL` | Aggiungi la voce di testo (passaggio 4.3). |
| Crash del gioco quando compare l'auto | Modello o file meta danneggiato; rimuovi le resource una alla volta per trovarlo e controlla che gli ID dei kit di `carcols.meta` siano unici. |
| Due pacchetti si contendono la stessa auto | Due resource caricano in streaming lo stesso nome di file: tienine una. |

## Prossimi passi

- [Streaming e limiti degli asset](streaming.md).

<small>Fonti: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Consultato il 2026-12-13.</small>
