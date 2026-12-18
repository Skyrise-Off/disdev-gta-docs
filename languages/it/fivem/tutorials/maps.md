---
title: "Aggiungere mappe e MLO"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 7
permalink: "/it/fivem/tutorials/maps.html"
description: "Le mappe cambiano il mondo: nuovi edifici, prop, strade o MLO (interni personalizzati in cui si può entrare). Come i veicoli, sono resource con una cartella…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Aggiungere mappe e MLO

Le mappe cambiano il mondo: nuovi edifici, prop, strade o **MLO** (interni personalizzati in cui si può entrare). Come i veicoli, sono resource con una cartella `stream`.

## I file

| File | Ruolo |
|---|---|
| `.ymap` | Posizionamento: quali oggetti vanno dove, entità, distanze dei LOD, zone timecycle |
| `.ytyp` | Archetype: definizioni degli oggetti e, per un MLO, dell'interno (stanze, portali) |
| `.ydr` / `.ydd` / `.yft` | Modelli |
| `.ytd` | Texture |
| `.ybn` | Collisioni (senza di esse si cade attraverso il pavimento) |
| `.ymf` (facoltativo) | Manifest delle dipendenze della mappa, di solito `_manifest.ymf` |

{: .note }
**Nota:** FiveM legge anche i file `.ymap` e `.ytyp` salvati come XML grezzo, purché il file si chiami `name.ymap` (senza `.xml` alla fine). Li legge il parser del gioco, quindi il comportamento può differire leggermente da CodeWalker.

## 1. Costruisci la resource

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

La maggior parte delle mappe non richiede altro: i file `.ytyp` in `stream/` vengono caricati automaticamente. Alcuni pacchetti chiedono una riga esplicita come `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: segui il manifest dell'autore.

## 2. Avviala

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Le resource delle mappe devono solo essere avviate; i giocatori devono riconnettersi per vedere le modifiche fatte mentre erano sul server.

## 3. IPL e interni del gioco

Molti interni di GTA V (appartamenti, uffici, bunker, nightclub, North Yankton…) non sono caricati di default. Sono **IPL**, caricati con `RequestIpl` (elenco e codice del loader nelle nostre [pagine sugli IPL](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) carica le parti mancanti della mappa e ti permette di dare uno stile a molti interni della modalità storia e di Online dalle tue resource:

1. Scarica l'ultima release e copia la cartella `bob74_ipl` in `resources/`.
2. Aggiungi `ensure bob74_ipl` a `server.cfg`, prima delle mappe che modificano gli stessi luoghi.

{: .warning }
**Attenzione:** Un MLO personalizzato messo dove c'è già un interno del gioco o un IPL provoca buchi, sfarfallii o pareti doppie. Leggi il README dell'MLO: spesso indica quale IPL disattivare (con `RemoveIpl`) o quale opzione di bob74_ipl spegnere.

## 4. Controlla in gioco

1. Vai sul posto (`/tp x y z` con i tuoi strumenti admin, o un waypoint).
2. Entra: le pareti devono essere solide e luci e suoni coerenti.
3. Tieni d'occhio F8 per gli avvisi di streaming.

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| Mappa non visibile | Resource non avviata, file fuori da `stream/`, o `this_is_a_map` mancante per una mappa che ne ha bisogno. |
| Cadi attraverso il pavimento | Collisione `.ybn` mancante o non caricata; scarica il pacchetto completo. |
| Sfarfallii o edifici doppi | Due mappe modificano lo stesso luogo, o l'edificio originale è ancora lì: rimuovine una, oppure l'IPL in conflitto. |
| Interno buio o vuoto | L'interno del gioco ha bisogno del suo IPL o dei suoi entity set: caricali con bob74_ipl o `RequestIpl`. |
| Texture sfocate o mancanti vicino alla mappa | Texture sovradimensionate: vedi [Streaming e limiti degli asset](streaming.md). |
| Manca la mappa di un aggiornamento recente | La [build del gioco](../basics/sv-enforcegamebuild.md) è troppo bassa. |

## Prossimi passi

- [Strumenti per gli asset](asset-tools.md) per modificare o creare mappe (CodeWalker, Blender con Sollumz).

<small>Fonti: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Consultato il 2026-12-13.</small>
