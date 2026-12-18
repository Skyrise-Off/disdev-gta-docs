---
title: "Ressource installieren"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 5
permalink: "/de/fivem/tutorials/resource.html"
description: "Eine Resource ist ein Ordner mit einer fxmanifest.lua (siehe Aufbau einer Resource). Eine zu installieren heißt: den Ordner an die richtige Stelle legen,…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ressource installieren

Eine Resource ist ein Ordner mit einer `fxmanifest.lua` (siehe [Aufbau einer Resource](../basics/resource-structure.md)). Eine zu installieren heißt: den Ordner an die richtige Stelle legen, sie nach dem starten, was sie braucht, und die Konsole lesen.

## 1. Den Ordner ablegen

1. Lade die Resource herunter. Nimm ein **Release**-Zip, wenn der Autor eines anbietet: Der Quellcode des Repositorys muss unter Umständen gebaut werden (NUI) oder ist neuer als die Doku.
2. Entpacke es. Der Ordner, der `fxmanifest.lua` enthält, ist die Resource; sein Name ist der Resource-Name.
3. Benenne den Ordner bei Bedarf um: `mything-main` muss zu `mything` werden, wenn die README oder andere Resources `mything` nennen.
4. Verschiebe ihn nach `resources/`, optional in einen Kategorieordner in eckigen Klammern:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Achtung:** Verschachtele den Ordner nicht doppelt (`resources/mything/mything/fxmanifest.lua`): Der Server sieht dann kein Manifest, und die Resource existiert nicht.

## 2. Die Abhängigkeiten lesen

Öffne `fxmanifest.lua` und die README. Achte auf:

- `dependencies { ... }` oder `dependency '...'`: Resources, die zuerst laufen müssen (`ox_lib`, `oxmysql`, ein Framework);
- `'@ox_lib/init.lua'` oder `'@oxmysql/lib/MySQL.lua'` in den Script-Listen: dasselbe;
- eine `.sql`-Datei zum Importieren ([Die Datenbank einrichten](database.md), Schritt 4);
- Items, die du deinem Inventar hinzufügen musst, eine auszufüllende `config.lua`.

## 3. In die server.cfg eintragen

Füge eine `ensure`-Zeile **nach** ihren Abhängigkeiten ein:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` startet jede Resource eines Kategorieordners in alphabetischer Reihenfolge. Nenne Resources, die voneinander abhängen, einzeln, wenn die Reihenfolge wichtig ist.

## 4. Ohne vollständigen Neustart starten

In der Serverkonsole oder in der txAdmin-*Live Console*:

```cfg
refresh
ensure mything
```

`refresh` lässt den Server neue oder geänderte Manifeste einlesen; `ensure` startet die Resource oder startet sie neu, wenn sie schon läuft (`restart mything` tut dasselbe für eine laufende, `stop mything` stoppt sie).

{: .tip }
**Tipp:** Wenn du `fxmanifest.lua` änderst oder Dateien oder gestreamte Assets hinzufügst, brauchst du `refresh` und dann einen Neustart der Resource. Spieler müssen sich eventuell neu verbinden, um neue gestreamte Modelle zu sehen.

## 5. Die Fehler lesen

- **Serverkonsole** (oder txAdmin): Fehler von Server-Scripts, SQL-Fehler, fehlende Abhängigkeiten.
- **Client-Konsole**: Drücke im Spiel **F8** für Fehler von Client-Scripts und NUI.
- Fehler nennen die Datei und die Zeile: `@mything/client/main.lua:42: attempt to index a nil value`.

## Fehlerbehebung

| Konsolenmeldung | Bedeutung | Lösung |
|---|---|---|
| `Couldn't find resource mything` | Kein Ordner mit einer `fxmanifest.lua` unter diesem Namen | Ordnername und Verschachtelung prüfen, dann `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Eine Abhängigkeit fehlt oder ist nicht gestartet | Installieren und früher mit `ensure` starten. |
| `attempt to index a nil value (global 'ESX')` (oder `QBCore`, `lib`) | Das Framework oder ox_lib wurde nach der Resource geladen oder ist in ihrem Manifest nicht deklariert | Startreihenfolge korrigieren; prüfen, ob die Resource für dein Framework gemacht ist. |
| `No such export ... in resource ...` | Falscher Resource-Name oder falsche Version | Die Version installieren, die die README verlangt. |
| `Table ... doesn't exist` | Das SQL wurde nicht importiert | Die `.sql` der Resource importieren. |
| NUI bleibt leer | NUI-Dateien nicht gebaut oder in `files` nicht enthalten | Das Release-Zip nutzen, nicht den rohen Quellcode. |

## Nächste Schritte

- [Fahrzeuge hinzufügen](vehicles.md), [Karten](maps.md) oder [Kleidung](clothing.md).

<small>Quellen: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Abgerufen am 2026-12-13.</small>
