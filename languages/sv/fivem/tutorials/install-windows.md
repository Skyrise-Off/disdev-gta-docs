---
title: "Installera en server på Windows"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 1
permalink: "/sv/fivem/tutorials/install-windows.html"
description: "Kör en FiveM-server (FXServer) på en Windows-dator eller en Windows-server, med webbpanelen txAdmin som följer med. Cirka 15 minuter."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installera en server på Windows

Kör en FiveM-server (FXServer) på en Windows-dator eller en Windows-server, med webbpanelen txAdmin som följer med. Cirka 15 minuter.

## Det här behöver du

- Windows 10 eller 11 (64-bit), eller Windows Server.
- Ett gratis Cfx-konto och en **licensnyckel** från [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) eller ett annat verktyg som öppnar `.7z`-filer.
- För en server som är öppen för andra: en fast offentlig IP-adress eller en router som du kan konfigurera (port forwarding).

{: .warning }
**Varning:** Din licensnyckel fungerar som ett lösenord. Posta den aldrig i en skärmbild, en Discord-kanal eller ett offentligt Git-repository. Om den läcker, generera en ny på Cfx Portal.

## 1. Ladda ner serverfilerna (artifacts)

1. Öppna [sidan med Windows-artifacts](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (länkad också från Cfx-sidan *Server Download*).
2. Välj **Latest Recommended**. *Latest Optional* är nyare men mindre testad: spara den till en testserver.
3. Ladda ner `server.7z`.

{: .note }
**Obs:** För en server med FiveM för GTAV Enhanced heter arkivet `cfx-server_win_x64`, programmet är `cfx-server.exe`, och [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) måste installeras först.

## 2. Skapa mappstrukturen

Håll programmet och din serverdata åtskilda, så att en uppdatering aldrig rör dina filer:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Skapa `C:\FXServer\server`.
2. Packa upp innehållet i `server.7z` dit. `FXServer.exe` måste ligga direkt i `server\`.

{: .tip }
**Tips:** Undvik sökvägar med mellanslag eller accenter, och lägg inte servern i `Program Files`, OneDrive eller på skrivbordet: behörigheter och filsynkronisering ger konstiga fel.

## 3. Första starten med txAdmin

1. Dubbelklicka på `FXServer.exe`. En konsol öppnas och visar en txAdmin-adress (port **40120**) och en PIN-kod med 4 siffror.
2. Webbläsaren öppnar txAdmin. Kontrollera PIN-koden och klicka på **Link Account**, logga sedan in med ditt Cfx-konto och ge åtkomst.
3. Välj ett lösenord för txAdmins adminkonto.
4. Ge din server ett namn.
5. Välj en distribution: **Popular Recipes** → *CFX Default FiveM* för en tom server, eller en framework-recipe (ESX Legacy, QBCore, Qbox: se [Installera ett framework](framework.md)). Framework-recipes kräver en databas: gör [Ställ in databasen](database.md) först.
6. Behåll den föreslagna datamappen, gå till **Recipe Deployer** och klicka på **Next**.
7. Klistra in din licensnyckel och klicka på **Run Recipe**.
8. Kontrollera den genererade `server.cfg` och klicka sedan på **Save & Run Server**.

Nästa gång startar du servern igen med `FXServer.exe` (eller den `.bat` som vissa guider skapar) och sköter den från `http://localhost:40120`.

## 4. Öppna portarna

FiveM använder **30120** i **TCP och UDP**. I en PowerShell som administratör:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Hemma ska du också vidarebefordra 30120 TCP och UDP från din router till den här datorn.

{: .warning }
**Varning:** Öppna inte port 40120 (txAdmin) mot internet om du inte behöver fjärråtkomst; om du gör det, använd ett långt och unikt lösenord.

## 5. Anslut

1. Starta FiveM, tryck på **F8** och skriv `connect localhost:30120` (eller din offentliga IP från ett annat nätverk).
2. Servern visas också i serverlistan när den är offentlig och dess licensnyckel är giltig.

## Felsökning

| Problem | Åtgärd |
|---|---|
| "No license key was specified" | Lägg till `sv_licenseKey "..."` i `server.cfg` (txAdmin gör det från receptet), och kontrollera att servern startar med `+exec server.cfg` när du kör den utan txAdmin. |
| Inga resources hittas, "Failed to start resource" | Servern startade inte från mappen som innehåller `resources/`: starta den från txAdmin, eller gör `cd` till servens datamapp först. |
| Vänner kan inte ansluta, du kan | Brandväggsregler eller routerns vidarebefordring saknas för 30120 TCP **och** UDP. |
| Mycket långsam start på Windows | Se Cfx FAQ om serverproblem (antivirus som skannar servermappen är en vanlig orsak: lägg till ett undantag). |
| Spelare ser en varning om "end of support" eller "end of life" | Dina artifacts är föråldrade: [uppdatera servern](update.md). |

## Nästa steg

- [Ställ in databasen](database.md) och [installera sedan ett framework](framework.md).
- Läs [Grundläggande säkerhet](security.md) innan du öppnar servern för spelare.

<small>Källor: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Hämtad 2026-12-13.</small>
