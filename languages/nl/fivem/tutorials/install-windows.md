---
title: "Een server installeren op Windows"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 1
permalink: "/nl/fivem/tutorials/install-windows.html"
description: "Draai een FiveM-server (FXServer) op een Windows-pc of Windows-server, met het txAdmin-webpaneel dat erin zit. Ongeveer 15 minuten."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Een server installeren op Windows

Draai een FiveM-server (FXServer) op een Windows-pc of Windows-server, met het txAdmin-webpaneel dat erin zit. Ongeveer 15 minuten.

## Wat je nodig hebt

- Windows 10 of 11 (64-bit), of Windows Server.
- Een gratis Cfx-account en een **licentiesleutel** van het [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) of een ander programma dat `.7z`-bestanden opent.
- Voor een server die openstaat voor anderen: een vast openbaar IP-adres of een router die je kunt configureren (port forwarding).

{: .warning }
**Let op:** Je licentiesleutel werkt als een wachtwoord. Post hem nooit in een screenshot, een Discord-kanaal of een openbare Git-repository. Als hij uitlekt, genereer je hem opnieuw op het Cfx Portal.

## 1. De serverbestanden downloaden (artifacts)

1. Open de [pagina met Windows-artifacts](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (ook gelinkt vanaf de Cfx-pagina *Server Download*).
2. Kies **Latest Recommended**. *Latest Optional* is nieuwer maar minder getest: bewaar die voor een testserver.
3. Download `server.7z`.

{: .note }
**Opmerking:** Voor een server van FiveM voor GTAV Enhanced heet het archief `cfx-server_win_x64`, is het programma `cfx-server.exe` en moet eerst de [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) zijn geïnstalleerd.

## 2. De mappen indelen

Houd het programma en je servergegevens gescheiden, zodat een update nooit je bestanden raakt:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Maak `C:\FXServer\server` aan.
2. Pak de inhoud van `server.7z` erin uit. `FXServer.exe` moet direct in `server\` staan.

{: .tip }
**Tip:** Vermijd paden met spaties of accenten en zet de server niet in `Program Files`, OneDrive of op het Bureaublad: rechten en bestandssynchronisatie veroorzaken vreemde fouten.

## 3. Eerste start met txAdmin

1. Dubbelklik op `FXServer.exe`. Er opent een console die een txAdmin-adres (poort **40120**) en een pincode van 4 cijfers toont.
2. De browser opent txAdmin. Controleer de pincode en klik op **Link Account**, log dan in met je Cfx-account en geef toegang.
3. Kies een wachtwoord voor het txAdmin-beheeraccount.
4. Geef je server een naam.
5. Kies een deployment: **Popular Recipes** → *CFX Default FiveM* voor een lege server, of een frameworkrecept (ESX Legacy, QBCore, Qbox: zie [Een framework installeren](framework.md)). Frameworkrecepten hebben een database nodig: doe eerst [De database instellen](database.md).
6. Houd de voorgestelde datamap aan, ga naar de **Recipe Deployer** en klik op **Next**.
7. Plak je licentiesleutel en klik op **Run Recipe**.
8. Controleer de gegenereerde `server.cfg` en klik dan op **Save & Run Server**.

Start de server de volgende keer weer met `FXServer.exe` (of het `.bat`-bestand dat sommige gidsen maken) en beheer hem via `http://localhost:40120`.

## 4. De poorten openen

FiveM gebruikt **30120** op **TCP en UDP**. In een PowerShell als administrator:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Thuis stuur je 30120 TCP en UDP ook door vanaf je router naar deze pc.

{: .warning }
**Let op:** Open poort 40120 (txAdmin) niet naar het internet, tenzij je toegang op afstand nodig hebt; doe je dat wel, gebruik dan een lang uniek wachtwoord.

## 5. Verbinden

1. Start FiveM, druk op **F8** en typ `connect localhost:30120` (of je openbare IP vanaf een ander netwerk).
2. De server verschijnt ook in de serverlijst zodra hij openbaar is en zijn licentiesleutel geldig is.

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| "No license key was specified" | Voeg `sv_licenseKey "..."` toe aan `server.cfg` (txAdmin doet dat vanuit het recept) en controleer of de server met `+exec server.cfg` start als je hem zonder txAdmin draait. |
| Geen resources gevonden, "Failed to start resource" | De server is niet gestart vanuit de map met `resources/`: start hem vanuit txAdmin, of ga eerst met `cd` naar de servergegevensmap. |
| Vrienden kunnen niet verbinden, jij wel | Firewallregels of routerforwarding ontbreken voor 30120 TCP **en** UDP. |
| Heel trage start op Windows | Zie de FAQ van Cfx over serverproblemen (een antivirusprogramma dat de servermap scant is een veelvoorkomende oorzaak: voeg een uitzondering toe). |
| Spelers zien een waarschuwing over "end of support" of "end of life" | Je artifacts zijn verouderd: [werk de server bij](update.md). |

## Volgende stappen

- [Stel de database in](database.md) en [installeer daarna een framework](framework.md).
- Lees [Basisbeveiliging](security.md) voordat je de server voor spelers opent.

<small>Bronnen: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Geraadpleegd op 2026-12-13.</small>
