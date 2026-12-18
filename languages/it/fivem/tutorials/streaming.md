---
title: "Streaming e limiti degli asset"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 9
permalink: "/it/fivem/tutorials/streaming.html"
description: "Lo \"streaming\" è il modo in cui FiveM invia ai giocatori i file di gioco personalizzati (modelli, texture, mappe, collisioni) e li carica come quelli del…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming e limiti degli asset

Lo "streaming" è il modo in cui FiveM invia ai giocatori i file di gioco personalizzati (modelli, texture, mappe, collisioni) e li carica come quelli del gioco. È semplice da usare, ma gli asset pesanti sono la prima causa di auto invisibili, texture mancanti e download lunghi.

## Come funziona la cartella stream

- Ogni file dentro la cartella `stream/` di una resource (sottocartelle comprese) viene inviato ai client e registrato nel gioco. Non serve alcuna riga nel manifest.
- Su FiveM for GTAV Enhanced, una cartella `stream_enhanced/` viene caricata **al posto di** `stream/` quando esiste. Una resource può includere entrambe per supportare Legacy ed Enhanced.
- I file vengono associati **per nome**. Due resource che caricano in streaming `police.yft` si contendono il file: vince quella avviata per ultima. Un file con il nome di un file del gioco lo sostituisce.
- I file di dati (`.meta`) non vengono caricati in streaming: dichiarali con `files` e `data_file` (vedi [Aggiungere veicoli](vehicles.md)).

| Estensione | Contenuto |
|---|---|
| `.yft` | Modello a frammenti (veicoli, oggetti rompibili) |
| `.ydr` | Modello drawable (prop) |
| `.ydd` | Dizionario di drawable (vestiti, parti dei ped) |
| `.ytd` | Dizionario di texture |
| `.ybn` | Collisione |
| `.ymap` / `.ytyp` | Posizionamento della mappa / archetype |
| `.ymt` | Dati di variazione dei ped (vestiti) |
| `.ypt` | Effetti particellari |

## 1. Tieni d'occhio gli avvisi sulle dimensioni

Quando una resource parte, la console del server controlla ogni asset in streaming. Oltre una certa dimensione stampa un avviso come:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Attenzione:** Tratta ogni avviso come un bug. L'obiettivo della community è **meno di 16 MiB di memoria fisica per asset**; gli avvisi diventano più severi oltre i 32 e i 48 MiB. Queste soglie vengono dai test della community, non da una tabella ufficiale di Cfx.

## 2. Ottimizza le texture

Le texture (`.ytd`) sono quasi sempre il problema: una singola texture 4096×4096 pesa più di un'intera auto fatta bene.

1. Apri il `.ytd` in un editor di texture ([Strumenti per gli asset](asset-tools.md): CodeWalker o OpenIV) ed esporta le texture.
2. Riduci quelle grandi: da 4096 a 2048 o 1024 è invisibile in gioco per la maggior parte delle superfici. Mantieni le dimensioni come potenze di due (512, 1024, 2048).
3. Salva nei formati DXT compressi: DXT1 (BC1) senza trasparenza, DXT5 (BC3) con trasparenza. I formati non compressi (A8R8G8B8) sono da quattro a otto volte più grandi.
4. Genera le mipmap, altrimenti la texture sfarfalla a distanza e costa più memoria.
5. Reimporta nel `.ytd` e controlla di nuovo la console.

{: .tip }
**Consiglio:** Correggi il pacchetto sorgente una volta sola invece che su ogni server: se vendi o condividi asset, consegnali già sotto i 16 MiB.

## 3. Mantieni i download ragionevoli

- Ogni giocatore scarica tutto ciò che carichi in streaming quando entra la prima volta, e di nuovo dopo ogni modifica. Rimuovi ciò che non usi.
- Raggruppa molti file piccoli in poche resource invece che in centinaia di resource minuscole.
- I giocatori con poca memoria possono abbassare `str_maxVehicleTextureRes` (console del client, predefinito `1024`) per limitare le texture dei veicoli, a scapito della qualità.

## 4. Legacy ed Enhanced

Gli asset creati per GTA V Legacy (Gen8) devono essere convertiti per FiveM for GTAV Enhanced (Gen9). **Alchemist** di Cfx (Windows 11, dal [Cfx Portal](https://portal.cfx.re/)) converte una cartella di asset Legacy e può anche ripulire ("refine") gli asset Legacy creati con vecchi strumenti. Metti i file convertiti in `stream_enhanced/`.

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| Auto o prop invisibile, o solo a basso dettaglio | Asset sovradimensionato: riduci le sue texture. |
| Le texture compaiono e scompaiono mentre guidi | Troppa memoria in streaming attorno al giocatore: ottimizza prima i file `.ytd` più grandi. |
| Compaiono due modelli diversi con lo stesso nome | Due resource caricano in streaming un file con lo stesso nome: rinominane o rimuovine una. |
| Le modifiche non si vedono | `refresh`, riavvia la resource e riconnettiti (i client mettono in cache i file in streaming). |
| L'asset funziona su Legacy, non su Enhanced | Non convertito: passalo in Alchemist e usa `stream_enhanced/`. |

## Prossimi passi

- [Strumenti per gli asset](asset-tools.md).

<small>Fonti: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Consultato il 2026-12-13.</small>
