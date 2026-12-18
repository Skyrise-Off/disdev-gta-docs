---
title: "Aggiornare il server"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 11
permalink: "/it/fivem/tutorials/update.html"
description: "Tenere un server aggiornato significa tre cose: il programma del server (gli artifact, con txAdmin dentro), le tue resource e la build del gioco che i…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Aggiornare il server

Tenere un server aggiornato significa tre cose: il programma del server (gli artifact, con txAdmin dentro), le tue resource e la build del gioco che i giocatori caricano.

## Perché è importante

- Cfx supporta un artifact **recommended** fino a sei settimane dopo il successivo, uno **latest** fino a due settimane dopo il successivo.
- I server non aggiornati mostrano ai giocatori un avviso di fine supporto (grigio) o di fine vita (rosso). Gli artifact non supportati più vecchi di tre mesi non sono più accessibili dall'elenco dei server.

## 1. Aggiorna gli artifact (e txAdmin)

txAdmin è incluso in FXServer: aggiornare gli artifact aggiorna anche txAdmin.

1. Annuncia un riavvio e ferma il server (txAdmin → *Stop*).
2. Fai un **backup** della cartella degli artifact (`server/`), di `txData/` e del tuo database.
3. Scarica la nuova build **Latest Recommended** ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) o [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Elimina il **contenuto** di `server/` ed estrai al suo interno la nuova build. Su Linux: `rm -rf alpine run.sh` in quella cartella, poi `tar xf fx.tar.xz`.
5. Avvia il server come prima e controlla la console e la versione mostrata da txAdmin.

{: .warning }
**Attenzione:** Sostituisci solo la cartella degli artifact. Le tue resource, `server.cfg` e i dati di txAdmin si trovano in `txData/` (o nella cartella dei dati del server) e non vanno eliminati.

{: .tip }
**Consiglio:** Prova prima un nuovo artifact su una copia di prova, soprattutto uno *Latest Optional*. Se qualcosa si rompe, rimetti il backup di `server/`: tornare indietro significa solo scambiare le cartelle.

## 2. Aggiorna le tue resource

1. Leggi il changelog o le note di rilascio di ogni resource prima di aggiornare: cerca le **modifiche incompatibili**, le nuove dipendenze e le migrazioni SQL.
2. Tieni le tue modifiche fuori dai file originali quando puoi (file di configurazione, file `editable`), così un aggiornamento non le sovrascrive.
3. Sostituisci la cartella con la nuova release, mantieni la tua configurazione ed esegui la migrazione SQL se c'è.
4. Aggiorna prima il nucleo, in quest'ordine: oxmysql → ox_lib → framework → ox_inventory/ox_target → il resto.
5. Riavvia il server e leggi la console.

{: .note }
**Nota:** Le resource installate con Git si possono aggiornare con `git pull` nella loro cartella; controlla prima i conflitti con le tue modifiche locali.

## 3. Scegli la build del gioco

La build del gioco decide quali contenuti DLC (veicoli, vestiti, interni) esistono sul tuo server. Viene letta solo all'avvio:

```cfg
sv_enforceGameBuild 3889
```

1. Controlla che le tue resource supportino la build che vuoi (le mappe e i pacchetti di vestiti spesso indicano un minimo).
2. Cambia la riga, riavvia l'intero server, connettiti una volta: i giocatori cambiano build automaticamente.
3. Dopo un cambio di build, controlla i vestiti add-on e tutto ciò che salva indici di vestiti.

Tutte le build, gli alias e cosa aggiunge ciascuna: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| Il server non parte dopo un aggiornamento | Ripristina la cartella `server/` precedente, poi aggiorna la resource che fallisce (spesso una vecchia che usa una funzione rimossa). |
| txAdmin chiede di configurare di nuovo | Hai eliminato `txData/` o ne hai cambiato la posizione: ripristinala oppure avvia con lo stesso `txDataPath`. |
| Errori SQL dopo l'aggiornamento di una resource | Una migrazione non è stata eseguita: applica l'aggiornamento SQL della resource. |
| I nuovi veicoli DLC non compaiono | La build del gioco è troppo bassa: alza `sv_enforceGameBuild`. |
| I giocatori vedono un avviso di fine vita | Gli artifact sono troppo vecchi: aggiornali (passaggio 1). |

<small>Fonti: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Consultato il 2026-12-13.</small>
