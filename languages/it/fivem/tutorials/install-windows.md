---
title: "Installare un server su Windows"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 1
permalink: "/it/fivem/tutorials/install-windows.html"
description: "Avvia un server FiveM (FXServer) su un PC Windows o su un server Windows, con il pannello web txAdmin incluso. Circa 15 minuti."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installare un server su Windows

Avvia un server FiveM (FXServer) su un PC Windows o su un server Windows, con il pannello web txAdmin incluso. Circa 15 minuti.

## Cosa ti serve

- Windows 10 o 11 (64 bit), oppure Windows Server.
- Un account Cfx gratuito e una **chiave di licenza** dal [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) o un altro strumento che apra i file `.7z`.
- Per un server aperto agli altri: un IP pubblico fisso o un router che puoi configurare (port forwarding).

{: .warning }
**Attenzione:** La tua chiave di licenza funziona come una password. Non pubblicarla mai in uno screenshot, in un canale Discord o in un repository Git pubblico. Se trapela, rigenerala dal Cfx Portal.

## 1. Scarica i file del server (artifact)

1. Apri la [pagina degli artifact per Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (collegata anche dalla pagina *Server Download* di Cfx).
2. Scegli **Latest Recommended**. *Latest Optional* è più recente ma meno testato: tienilo per un server di prova.
3. Scarica `server.7z`.

{: .note }
**Nota:** Per un server FiveM for GTAV Enhanced, l'archivio si chiama `cfx-server_win_x64`, il programma è `cfx-server.exe` e prima va installato il [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe).

## 2. Organizza le cartelle

Tieni separati il programma e i dati del server, così un aggiornamento non tocca mai i tuoi file:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Crea `C:\FXServer\server`.
2. Estrai al suo interno il contenuto di `server.7z`. `FXServer.exe` deve trovarsi direttamente dentro `server\`.

{: .tip }
**Consiglio:** Evita percorsi con spazi o accenti e non mettere il server in `Program Files`, OneDrive o sul Desktop: permessi e sincronizzazione dei file causano errori strani.

## 3. Primo avvio con txAdmin

1. Fai doppio clic su `FXServer.exe`. Si apre una console che mostra un indirizzo txAdmin (porta **40120**) e un PIN di 4 cifre.
2. Il browser apre txAdmin. Controlla il PIN e clicca **Link Account**, poi accedi con il tuo account Cfx e consenti l'accesso.
3. Scegli una password per l'account amministratore di txAdmin.
4. Dai un nome al tuo server.
5. Scegli un deployment: **Popular Recipes** → *CFX Default FiveM* per un server vuoto, oppure una recipe di un framework (ESX Legacy, QBCore, Qbox: vedi [Installare un framework](framework.md)). Le recipe dei framework richiedono un database: prima segui [Configurare il database](database.md).
6. Mantieni la cartella dei dati suggerita, vai al **Recipe Deployer**, clicca **Next**.
7. Incolla la tua chiave di licenza e clicca **Run Recipe**.
8. Controlla il `server.cfg` generato, poi **Save & Run Server**.

La volta successiva, riavvia il server con `FXServer.exe` (o con il `.bat` che alcune guide creano) e gestiscilo da `http://localhost:40120`.

## 4. Apri le porte

FiveM usa la porta **30120** in **TCP e UDP**. In un PowerShell da amministratore:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

A casa, inoltra anche la 30120 TCP e UDP dal router a questo PC.

{: .warning }
**Attenzione:** Non aprire la porta 40120 (txAdmin) a internet a meno che ti serva l'accesso remoto; se lo fai, usa una password lunga e unica.

## 5. Connettiti

1. Avvia FiveM, premi **F8** e digita `connect localhost:30120` (o il tuo IP pubblico da un'altra rete).
2. Il server compare anche nell'elenco dei server quando è pubblico e la sua chiave di licenza è valida.

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| "No license key was specified" | Aggiungi `sv_licenseKey "..."` a `server.cfg` (txAdmin lo fa dalla recipe) e controlla che il server parta con `+exec server.cfg` quando lo avvii senza txAdmin. |
| No resources found, "Failed to start resource" | Il server non è partito dalla cartella che contiene `resources/`: avvialo da txAdmin, oppure usa `cd` nella cartella dei dati del server prima. |
| Gli amici non riescono a connettersi, tu sì | Mancano le regole del firewall o l'inoltro del router per la 30120 TCP **e** UDP. |
| Avvio molto lento su Windows | Vedi la FAQ sui problemi dei server di Cfx (l'antivirus che scansiona la cartella del server è una causa frequente: aggiungi un'esclusione). |
| I giocatori vedono un avviso di "end of support" o "end of life" | I tuoi artifact sono obsoleti: [aggiorna il server](update.md). |

## Prossimi passi

- [Configura il database](database.md), poi [installa un framework](framework.md).
- Leggi [Sicurezza di base](security.md) prima di aprire il server ai giocatori.

<small>Fonti: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Consultato il 2026-12-13.</small>
