---
title: "Strumenti per gli asset"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 10
permalink: "/it/fivem/tutorials/asset-tools.html"
description: "I programmi che la community usa per aprire, modificare e creare asset di GTA V, e a cosa serve ciascuno. Altri link in Strumenti per sviluppatori."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Strumenti per gli asset

I programmi che la community usa per aprire, modificare e creare asset di GTA V, e a cosa serve ciascuno. Altri link in [Strumenti per sviluppatori](../tools.md).

| Strumento | A cosa serve | Prezzo, licenza |
|---|---|---|
| **CodeWalker** | Esplorare i file del gioco (RPF Explorer), vedere e modificare la mappa in 3D, posizionare prop, modificare `.ymap`/`.ytyp`, vedere e modificare texture, esportare e importare XML | Gratuito, open source (GitHub); release e nametable sul suo Discord |
| **OpenIV** | Sfogliare ed estrarre gli archivi del gioco, vedere modelli e texture, modificare `.ytd` e file meta | Download gratuito, sorgente chiuso; ultima release 4.1 (gennaio 2022) |
| **Blender + Sollumz** | Creare o modificare modelli (veicoli, prop, MLO, vestiti), collisioni e LOD, ed esportarli nei formati di GTA | Entrambi gratuiti; Blender è GPL, Sollumz è un add-on open source di Blender (GitHub) |
| **Alchemist** (Cfx) | Convertire gli asset Legacy per FiveM for GTAV Enhanced e sistemare ("refine") vecchi asset Legacy | Gratuito, Windows 11, dal Cfx Portal |
| **Catalyst** (Cfx) | Creare effetti particellari (`.ypt`) come grafi di nodi con anteprima in tempo reale, per Legacy ed Enhanced | Da Cfx |
| **Strumenti per i vestiti** (grzyClothTool, durty-cloth-tool) | Costruire pacchetti di vestiti add-on e i loro `.ymt` | Strumenti della community; leggi ogni licenza |

## Prepara uno spazio di lavoro (manuale degli asset di Cfx, parte 1)

1. **CodeWalker:** scarica l'ultima release dal suo Discord (`#releases`), estraila, avvia *CodeWalker RPF Explorer*, indicagli la cartella di GTA V e attiva *Options → Start in Edit Mode*. Scarica il `nametables.rpf` aggiornato che indica, così i nomi degli asset vengono risolti.
2. **Blender:** installa la release attuale da [blender.org](https://www.blender.org/download/).
3. **Sollumz:** scarica `Sollumz.zip` dalle [release](https://github.com/Sollumz/Sollumz/releases), poi in Blender *Edit → Preferences → Get Extensions → Install from Disk*. Accetta la libreria nativa facoltativa quando richiesto: abilita l'importazione e l'esportazione binaria diretta.

{: .warning }
**Attenzione:** Lavora su copie. Non modificare mai gli archivi RPF dell'installazione di GTA V con cui giochi a FiveM: FiveM carica in streaming le tue modifiche dalle resource, e un'installazione del gioco modificata può rompersi o essere segnalata. Esporta ciò che ti serve, modificalo e metti il risultato nella cartella `stream/` di una resource.

{: .note }
**Nota:** OpenIV e CodeWalker leggono per te i file del gioco; gli asset che estrai appartengono comunque a Rockstar Games. Condividi le tue creazioni, non i file del gioco.

## Quale strumento per quale lavoro

| Lavoro | Strumento |
|---|---|
| Trovare il nome e la posizione di un prop | CodeWalker (vista del mondo, selezione) |
| Ridurre una texture sovradimensionata | Editor di texture di CodeWalker o OpenIV (vedi [Streaming e limiti degli asset](streaming.md)) |
| Spostare o aggiungere oggetti sulla mappa | CodeWalker (modifica ymap), poi salva il `.ymap` in una resource |
| Costruire un MLO o un nuovo modello | Blender + Sollumz, poi CodeWalker per posizionarlo |
| Fare un pacchetto di vestiti | Blender + Sollumz per i modelli, uno strumento per i vestiti per il pacchetto |
| Far girare asset Legacy su Enhanced | Alchemist |

## Prossimi passi

- [Aggiungi mappe e MLO](maps.md), [Aggiungi veicoli](vehicles.md), [Aggiungi vestiti](clothing.md).

<small>Fonti: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Consultato il 2026-12-13.</small>
