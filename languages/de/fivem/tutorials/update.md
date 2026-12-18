---
title: "Server aktualisieren"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 11
permalink: "/de/fivem/tutorials/update.html"
description: "Einen Server aktuell zu halten bedeutet drei Dinge: das Serverprogramm (Artifacts, mit txAdmin darin), deine Resources und den Game-Build, den die Spieler…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Server aktualisieren

Einen Server aktuell zu halten bedeutet drei Dinge: das Serverprogramm (Artifacts, mit txAdmin darin), deine Resources und den Game-Build, den die Spieler laden.

## Warum das wichtig ist

- Cfx unterstützt ein **recommended** Artifact bis sechs Wochen nach dem nächsten und ein **latest** bis zwei Wochen nach dem nächsten.
- Veraltete Server zeigen Spielern eine Warnung „end of support“ (grau) oder „end of life“ (rot). Nicht mehr unterstützte Artifacts, die älter als drei Monate sind, lassen sich nicht mehr über den Serverbrowser betreten.

## 1. Die Artifacts (und txAdmin) aktualisieren

txAdmin wird mit FXServer ausgeliefert: Wer die Artifacts aktualisiert, aktualisiert auch txAdmin.

1. Kündige einen Neustart an und stoppe den Server (txAdmin → *Stop*).
2. **Sichere** den Artifacts-Ordner (`server/`), dein `txData/` und deine Datenbank.
3. Lade den neuen **Latest Recommended**-Build herunter ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) oder [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Lösche den **Inhalt** von `server/` und entpacke den neuen Build hinein. Unter Linux: `rm -rf alpine run.sh` in diesem Ordner, dann `tar xf fx.tar.xz`.
5. Starte den Server wie zuvor und prüfe die Konsole und die von txAdmin angezeigte Version.

{: .warning }
**Achtung:** Ersetze nur den Artifacts-Ordner. Deine Resources, `server.cfg` und die txAdmin-Daten liegen in `txData/` (oder deinem Serverdaten-Ordner) und dürfen nicht gelöscht werden.

{: .tip }
**Tipp:** Probiere ein neues Artifact zuerst an einer Testkopie aus, besonders ein *Latest Optional*. Wenn etwas kaputtgeht, spiele die Sicherung von `server/` zurück: Zurückgehen heißt nur, Ordner auszutauschen.

## 2. Deine Resources aktualisieren

1. Lies vor dem Update das Changelog oder die Release Notes jeder Resource: Achte auf **Breaking Changes**, neue Abhängigkeiten und SQL-Migrationen.
2. Halte eigene Änderungen möglichst aus den Originaldateien heraus (Config-Dateien, `editable`-Dateien), damit ein Update sie nicht überschreibt.
3. Ersetze den Ordner durch das neue Release, behalte deine Config und führe die SQL-Migration aus, falls es eine gibt.
4. Aktualisiere zuerst den Kern, in dieser Reihenfolge: oxmysql → ox_lib → Framework → ox_inventory/ox_target → der Rest.
5. Starte den Server neu und lies die Konsole.

{: .note }
**Hinweis:** Mit Git installierte Resources lassen sich mit `git pull` in ihrem Ordner aktualisieren; prüfe vorher auf Konflikte mit deinen lokalen Änderungen.

## 3. Den Game-Build wählen

Der Game-Build bestimmt, welche DLC-Inhalte (Fahrzeuge, Kleidung, Interiors) auf deinem Server existieren. Er wird nur beim Start gelesen:

```cfg
sv_enforceGameBuild 3889
```

1. Prüfe, ob deine Resources den gewünschten Build unterstützen (Karten- und Kleidungspakete nennen oft ein Minimum).
2. Ändere die Zeile, starte den ganzen Server neu, verbinde dich einmal: Die Spieler wechseln den Build automatisch.
3. Prüfe nach einem Build-Wechsel Add-on-Kleidung und alles, was Kleidungsindizes speichert.

Alle Builds, Aliase und was jeder hinzufügt: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| Der Server startet nach einem Update nicht | Den vorherigen Ordner `server/` zurückspielen, dann die fehlschlagende Resource aktualisieren (oft eine alte, die ein entferntes Feature nutzt). |
| txAdmin verlangt eine neue Einrichtung | Du hast `txData/` gelöscht oder seinen Ort geändert: Stelle es wieder her oder starte mit demselben `txDataPath`. |
| SQL-Fehler nach einem Resource-Update | Eine Migration wurde nicht ausgeführt: Wende das SQL-Update der Resource an. |
| Neue DLC-Fahrzeuge spawnen nicht | Der Game-Build ist zu niedrig: Erhöhe `sv_enforceGameBuild`. |
| Spieler sehen eine Warnung „end of life“ | Die Artifacts sind zu alt: Aktualisiere sie (Schritt 1). |

<small>Quellen: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Abgerufen am 2026-12-13.</small>
