---
title: "Installer en server på Windows"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 1
permalink: "/da/fivem/tutorials/install-windows.html"
description: "Kør en FiveM-server (FXServer) på en Windows-pc eller en Windows-server med txAdmin-webpanelet, der følger med. Cirka 15 minutter."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installer en server på Windows

Kør en FiveM-server (FXServer) på en Windows-pc eller en Windows-server med txAdmin-webpanelet, der følger med. Cirka 15 minutter.

## Hvad du skal bruge

- Windows 10 eller 11 (64-bit) eller Windows Server.
- En gratis Cfx-konto og en **licensnøgle** fra [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) eller et andet program, der kan åbne `.7z`-filer.
- Til en server, der er åben for andre: en fast offentlig IP eller en router, du kan konfigurere (port forwarding).

{: .warning }
**Advarsel:** Din licensnøgle fungerer som en adgangskode. Del den aldrig i et skærmbillede, en Discord-kanal eller et offentligt Git-repository. Hvis den lækker, så generér en ny på Cfx Portal.

## 1. Download serverfilerne (artifacts)

1. Åbn [siden med Windows-artifacts](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (der også er linket fra Cfx-siden *Server Download*).
2. Vælg **Latest Recommended**. *Latest Optional* er nyere, men mindre testet: gem den til en testserver.
3. Download `server.7z`.

{: .note }
**Bemærk:** Til en FiveM for GTAV Enhanced-server hedder arkivet `cfx-server_win_x64`, programmet er `cfx-server.exe`, og [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) skal installeres først.

## 2. Opret mapperne

Hold programmet og dine serverdata adskilt, så en opdatering aldrig rører dine filer:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Opret `C:\FXServer\server`.
2. Udpak indholdet af `server.7z` dér. `FXServer.exe` skal ligge direkte i `server\`.

{: .tip }
**Tip:** Undgå stier med mellemrum eller specialtegn, og læg ikke serveren i `Program Files`, OneDrive eller på skrivebordet: rettigheder og filsynkronisering giver mærkelige fejl.

## 3. Første start med txAdmin

1. Dobbeltklik på `FXServer.exe`. En konsol åbner og viser en txAdmin-adresse (port **40120**) og en PIN-kode på 4 cifre.
2. Browseren åbner txAdmin. Tjek PIN-koden, og klik på **Link Account**, log derefter ind med din Cfx-konto, og giv adgang.
3. Vælg en adgangskode til txAdmins administratorkonto.
4. Giv din server et navn.
5. Vælg en opsætning: **Popular Recipes** → *CFX Default FiveM* til en tom server, eller en framework-opskrift (ESX Legacy, QBCore, Qbox: se [Installér et framework](framework.md)). Framework-opskrifter kræver en database: følg først [Opsæt databasen](database.md).
6. Behold den foreslåede datamappe, gå til **Recipe Deployer**, og klik på **Next**.
7. Indsæt din licensnøgle, og klik på **Run Recipe**.
8. Tjek den genererede `server.cfg`, og klik derefter på **Save & Run Server**.

Næste gang starter du serveren igen med `FXServer.exe` (eller den `.bat`, nogle guides opretter) og administrerer den fra `http://localhost:40120`.

## 4. Åbn portene

FiveM bruger **30120** i **TCP og UDP**. I en PowerShell som administrator:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Hjemme skal du også viderestille 30120 TCP og UDP fra din router til denne pc.

{: .warning }
**Advarsel:** Åbn ikke port 40120 (txAdmin) mod internettet, medmindre du har brug for fjernadgang; gør du det, så brug en lang, unik adgangskode.

## 5. Opret forbindelse

1. Start FiveM, tryk på **F8**, og skriv `connect localhost:30120` (eller din offentlige IP fra et andet netværk).
2. Serveren vises også på serverlisten, når den er offentlig, og dens licensnøgle er gyldig.

## Fejlfinding

| Problem | Løsning |
|---|---|
| "No license key was specified" | Tilføj `sv_licenseKey "..."` til `server.cfg` (txAdmin gør det ud fra opskriften), og tjek, at serveren starter med `+exec server.cfg`, når du kører den uden txAdmin. |
| No resources found, "Failed to start resource" | Serveren startede ikke fra den mappe, der indeholder `resources/`: start den fra txAdmin, eller brug `cd` til servermappen først. |
| Venner kan ikke oprette forbindelse, men det kan du | Firewallregler eller routerens videresendelse mangler for 30120 TCP **og** UDP. |
| Meget langsom start på Windows | Se Cfx' FAQ om serverproblemer (antivirus, der scanner servermappen, er en hyppig årsag: tilføj en undtagelse). |
| Spillere ser en advarsel om "end of support" eller "end of life" | Dine artifacts er forældede: [opdatér serveren](update.md). |

## Næste skridt

- [Opsæt databasen](database.md), og [installér derefter et framework](framework.md).
- Læs [Grundlæggende sikkerhed](security.md), før du åbner serveren for spillere.

<small>Kilder: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Set den 2026-12-13.</small>
