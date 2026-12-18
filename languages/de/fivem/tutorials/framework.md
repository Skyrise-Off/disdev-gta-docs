---
title: "Framework installieren"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 4
permalink: "/de/fivem/tutorials/framework.html"
description: "Ein Framework gibt deinem Server Charaktere, Jobs, Geld und Items. Wähle eines pro Server: ESX Legacy, QBCore oder Qbox (verglichen im Framework-Vergleich).…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Framework installieren

Ein Framework gibt deinem Server Charaktere, Jobs, Geld und Items. Wähle **eines** pro Server: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) oder [Qbox](../frameworks/qbox.md) (verglichen im [Framework-Vergleich](../frameworks/comparison.md)). Der schnellste und sicherste Weg ist ein txAdmin-Recipe.

## Bevor du anfängst

- Ein Server mit txAdmin ([Windows](install-windows.md) oder [Linux](install-linux.md)).
- Eine MariaDB-Datenbank und ein Benutzer ([Die Datenbank einrichten](database.md)).
- Dein Lizenzschlüssel vom [Cfx Portal](https://portal.cfx.re/).

## 1. Mit einem txAdmin-Recipe (empfohlen)

1. Starte in txAdmin ein neues Serverprofil (erster Start oder bei einer frischen Installation *Settings* → *Master Actions* → Reset).
2. Wähle **Popular Recipes** und das Framework: *ESX Legacy*, *QBCore Framework* oder *QBox Framework*.
3. Behalte den vorgeschlagenen Datenordner und öffne den **Recipe Deployer**.
4. Füge den Lizenzschlüssel ein. Öffne die Datenbankoptionen: Host `localhost`, Port `3306`, dein Datenbankbenutzer, Passwort und Datenbankname.
5. Klicke auf **Run Recipe**. Das Recipe lädt die Resources herunter, importiert das SQL und schreibt die `server.cfg`.
6. Lies die erzeugte `server.cfg`, behalte eine Kopie und klicke dann auf **Save & Run Server**.
7. Lass bei QBCore den ersten Start zu Ende laufen: Er installiert einmalig Node-Pakete (yarn).

{: .tip }
**Tipp:** Ein Recipe liefert einen stimmigen Satz an Versionen, die in der richtigen Reihenfolge starten. Dasselbe von Hand nachzubauen ist die Hauptquelle für Fragen wie „es startet nicht“.

## 2. Von Hand

Lade die neuesten Releases von GitHub herunter (nicht über den grünen Button *Code*, wenn es ein Release gibt), lege sie in `resources/`, importiere die SQL-Dateien und starte sie dann in dieser Reihenfolge.

**ESX Legacy** (`es_extended.sql` importieren, dann das SQL jedes Addons):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (`qbcore.sql` importieren):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync sowie aktuelle Versionen von ox_lib und ox_inventory sind erforderlich):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Achtung:** Das Framework muss vor jeder Resource starten, die es nutzt, und oxmysql vor dem Framework. Eine zu früh gestartete Resource schlägt mit Fehlern wie `attempt to index a nil value (global 'ESX')` fehl.

## 3. Die ox-Resources

Die meisten modernen Scripts stützen sich unabhängig vom Framework auf die Overextended-Resources (Details unter [Resources](../resources.md) und [Bibliotheken](../libraries.md)):

| Resource | Was sie tut | Hinweis |
|---|---|---|
| `ox_lib` | Gemeinsame UI- und Hilfsbibliothek (Menüs, Benachrichtigungen, Callbacks, Zonen) | In einem Manifest mit `shared_script '@ox_lib/init.lua'` laden |
| `oxmysql` | Datenbankzugriff | Startet zuerst, braucht `mysql_connection_string` |
| `ox_inventory` | Slot-Inventar, Items, Shops, Stashes | Items in `ox_inventory/data/items.lua`; startet direkt nach dem Framework |
| `ox_target` | „Third Eye“-Interaktionsauswahl | Startet vor den Scripts, die Ziele hinzufügen |

## 4. Prüfen

1. Beobachte die Konsole beim Start: Jede Resource-Zeile sollte ohne rote Fehler enden.
2. Verbinde dich, erstelle einen Charakter, öffne das Inventar.
3. Gib dir selbst Admin-Rechte per ACE (siehe [Grundlegende Sicherheit](security.md)).

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| Das Recipe scheitert beim Herunterladen | GitHub-Ratenlimit oder Netzwerkproblem: Führe es etwas später erneut aus. |
| `Table 'fivem.users' doesn't exist` (ESX) oder `players` (QBCore) | Das SQL des Frameworks wurde nicht in die richtige Datenbank importiert. |
| Qbox weigert sich zu starten | OneSync aus, `inventory:framework` nicht gesetzt, oder ox_lib/ox_inventory zu alt. |
| Inventar ist leer oder Items fehlen | ox_inventory wurde vor dem Framework gestartet, oder das Item ist nicht in `items.lua` definiert. |
| Schwarzer Bildschirm bei der Charaktererstellung | Eine Skin- oder Multicharacter-Resource eines anderen Frameworks ist beigemischt: Nutze den Satz des Recipes. |

## Nächste Schritte

- [Eine Resource installieren](resource.md).

<small>Quellen: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Abgerufen am 2026-12-13.</small>
