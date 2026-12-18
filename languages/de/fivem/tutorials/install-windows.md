---
title: "Server unter Windows installieren"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 1
permalink: "/de/fivem/tutorials/install-windows.html"
description: "Betreibe einen FiveM-Server (FXServer) auf einem Windows-PC oder Windows-Server, mit dem darin enthaltenen Web-Panel txAdmin. Etwa 15 Minuten."
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Server unter Windows installieren

Betreibe einen FiveM-Server (FXServer) auf einem Windows-PC oder Windows-Server, mit dem darin enthaltenen Web-Panel txAdmin. Etwa 15 Minuten.

## Was du brauchst

- Windows 10 oder 11 (64 Bit) oder Windows Server.
- Ein kostenloses Cfx-Konto und einen **Lizenzschlüssel** vom [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) oder ein anderes Tool, das `.7z`-Dateien öffnet.
- Für einen Server, der für andere offen ist: eine feste öffentliche IP oder einen Router, den du konfigurieren kannst (Portweiterleitung).

{: .warning }
**Achtung:** Dein Lizenzschlüssel funktioniert wie ein Passwort. Poste ihn nie in einem Screenshot, einem Discord-Kanal oder einem öffentlichen Git-Repository. Wenn er geleakt wird, generiere ihn im Cfx Portal neu.

## 1. Die Server-Dateien herunterladen (Artifacts)

1. Öffne die [Seite mit den Windows-Artifacts](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (auch von der Cfx-Seite *Server Download* verlinkt).
2. Wähle **Latest Recommended**. *Latest Optional* ist neuer, aber weniger getestet: Nutze es für einen Testserver.
3. Lade `server.7z` herunter.

{: .note }
**Hinweis:** Bei einem Server für FiveM for GTAV Enhanced heißt das Archiv `cfx-server_win_x64`, das Programm `cfx-server.exe`, und das [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) muss zuerst installiert sein.

## 2. Die Ordner anlegen

Halte das Programm und deine Serverdaten getrennt, damit ein Update nie deine Dateien berührt:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Lege `C:\FXServer\server` an.
2. Entpacke den Inhalt von `server.7z` hinein. `FXServer.exe` muss direkt in `server\` liegen.

{: .tip }
**Tipp:** Vermeide Pfade mit Leerzeichen oder Umlauten und lege den Server nicht in `Program Files`, OneDrive oder auf den Desktop: Berechtigungen und Dateisynchronisation verursachen merkwürdige Fehler.

## 3. Erster Start mit txAdmin

1. Doppelklicke auf `FXServer.exe`. Eine Konsole öffnet sich und zeigt eine txAdmin-Adresse (Port **40120**) und eine vierstellige PIN.
2. Der Browser öffnet txAdmin. Prüfe die PIN, klicke auf **Link Account**, melde dich mit deinem Cfx-Konto an und erlaube den Zugriff.
3. Wähle ein Passwort für das txAdmin-Adminkonto.
4. Gib deinem Server einen Namen.
5. Wähle ein Deployment: **Popular Recipes** → *CFX Default FiveM* für einen leeren Server oder ein Framework-Recipe (ESX Legacy, QBCore, Qbox: siehe [Ein Framework installieren](framework.md)). Framework-Recipes brauchen eine Datenbank: Erledige zuerst [Die Datenbank einrichten](database.md).
6. Behalte den vorgeschlagenen Datenordner, gehe zum **Recipe Deployer** und klicke auf **Next**.
7. Füge deinen Lizenzschlüssel ein und klicke auf **Run Recipe**.
8. Prüfe die erzeugte `server.cfg` und klicke dann auf **Save & Run Server**.

Beim nächsten Mal startest du den Server wieder mit `FXServer.exe` (oder der `.bat`, die manche Anleitungen anlegen) und verwaltest ihn über `http://localhost:40120`.

## 4. Die Ports öffnen

FiveM nutzt **30120** über **TCP und UDP**. In einer PowerShell mit Administratorrechten:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Zu Hause leitest du außerdem 30120 TCP und UDP von deinem Router an diesen PC weiter.

{: .warning }
**Achtung:** Öffne Port 40120 (txAdmin) nicht zum Internet, außer du brauchst Fernzugriff; wenn doch, nutze ein langes, einzigartiges Passwort.

## 5. Verbinden

1. Starte FiveM, drücke **F8** und gib `connect localhost:30120` ein (oder deine öffentliche IP aus einem anderen Netzwerk).
2. Der Server erscheint auch in der Serverliste, sobald er öffentlich ist und sein Lizenzschlüssel gültig ist.

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| „No license key was specified“ | Füge `sv_licenseKey "..."` zur `server.cfg` hinzu (txAdmin macht das aus dem Recipe) und prüfe, dass der Server mit `+exec server.cfg` startet, wenn du ihn ohne txAdmin ausführst. |
| Keine Resources gefunden, „Failed to start resource“ | Der Server wurde nicht aus dem Ordner gestartet, der `resources/` enthält: Starte ihn über txAdmin oder wechsle zuerst mit `cd` in den Serverdaten-Ordner. |
| Freunde können sich nicht verbinden, du schon | Firewall-Regeln oder Router-Weiterleitung fehlen für 30120 TCP **und** UDP. |
| Sehr langsamer Start unter Windows | Siehe die FAQ zu Cfx-Server-Problemen (ein Virenscanner, der den Serverordner prüft, ist eine häufige Ursache: Füge eine Ausnahme hinzu). |
| Spieler sehen eine Warnung „end of support“ oder „end of life“ | Deine Artifacts sind veraltet: [Aktualisiere den Server](update.md). |

## Nächste Schritte

- [Die Datenbank einrichten](database.md), dann [ein Framework installieren](framework.md).
- Lies [Grundlegende Sicherheit](security.md), bevor du den Server für Spieler öffnest.

<small>Quellen: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Abgerufen am 2026-12-13.</small>
