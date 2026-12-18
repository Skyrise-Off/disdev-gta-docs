---
title: "Streaming und Asset-Grenzen"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 9
permalink: "/de/fivem/tutorials/streaming.html"
description: "„Streaming“ ist die Art, wie FiveM eigene Spieldateien (Modelle, Texturen, Karten, Kollisionen) an Spieler sendet und wie die spieleigenen lädt. Es ist…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming und Asset-Grenzen

„Streaming“ ist die Art, wie FiveM eigene Spieldateien (Modelle, Texturen, Karten, Kollisionen) an Spieler sendet und wie die spieleigenen lädt. Es ist einfach zu benutzen, aber schwere Assets sind die häufigste Ursache für unsichtbare Autos, fehlende Texturen und lange Downloads.

## Wie der Ordner stream funktioniert

- Jede Datei im Ordner `stream/` einer Resource (Unterordner eingeschlossen) wird an die Clients gesendet und beim Spiel registriert. Eine Manifest-Zeile ist nicht nötig.
- Bei FiveM for GTAV Enhanced wird ein Ordner `stream_enhanced/` **anstelle von** `stream/` geladen, wenn er existiert. Eine Resource kann beide mitliefern, um Legacy und Enhanced zu unterstützen.
- Dateien werden **über den Namen** zugeordnet. Zwei Resources, die `police.yft` streamen, streiten: Die zuletzt gestartete gewinnt. Eine Datei, die wie eine Spieldatei heißt, ersetzt sie.
- Datendateien (`.meta`) werden nicht gestreamt: Deklariere sie mit `files` und `data_file` (siehe [Fahrzeuge hinzufügen](vehicles.md)).

| Endung | Inhalt |
|---|---|
| `.yft` | Fragment-Modell (Fahrzeuge, zerbrechliche Objekte) |
| `.ydr` | Drawable-Modell (Props) |
| `.ydd` | Drawable-Dictionary (Kleidung, Ped-Teile) |
| `.ytd` | Textur-Dictionary |
| `.ybn` | Kollision |
| `.ymap` / `.ytyp` | Kartenplatzierung / Archetypen |
| `.ymt` | Ped-Variationsdaten (Kleidung) |
| `.ypt` | Partikeleffekte |

## 1. Auf die Größenwarnungen achten

Wenn eine Resource startet, prüft die Serverkonsole jedes gestreamte Asset. Oberhalb einer bestimmten Größe gibt sie eine Warnung aus, etwa:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Achtung:** Behandle jede Warnung wie einen Bug. Das Ziel der Community ist **unter 16 MiB physischem Speicher pro Asset**; die Warnungen werden oberhalb von 32 und 48 MiB deutlicher. Diese Schwellen stammen aus Tests der Community, nicht aus einer offiziellen Tabelle von Cfx.

## 2. Texturen optimieren

Texturen (`.ytd`) sind fast immer das Problem: Eine einzige 4096×4096-Textur wiegt mehr als ein ganzes gut gemachtes Auto.

1. Öffne die `.ytd` in einem Textur-Editor ([Asset-Tools](asset-tools.md): CodeWalker oder OpenIV) und exportiere die Texturen.
2. Verkleinere die großen: 4096 → 2048 oder 1024 ist im Spiel bei den meisten Oberflächen unsichtbar. Behalte Zweierpotenzen als Größen bei (512, 1024, 2048).
3. Speichere in komprimierten DXT-Formaten: DXT1 (BC1) ohne Transparenz, DXT5 (BC3) mit Transparenz. Unkomprimierte Formate (A8R8G8B8) sind vier- bis achtmal größer.
4. Erzeuge Mipmaps, sonst flackert die Textur in der Ferne und kostet mehr Speicher.
5. Importiere sie wieder in die `.ytd` und prüfe die Konsole erneut.

{: .tip }
**Tipp:** Repariere das Quell-Pack einmal, statt jeden Server: Wenn du Assets verkaufst oder teilst, liefere sie bereits unter 16 MiB aus.

## 3. Downloads vernünftig halten

- Jeder Spieler lädt beim ersten Beitritt alles herunter, was du streamst, und nach jeder Änderung erneut. Entferne, was du nicht nutzt.
- Fasse viele kleine Dateien in wenigen Resources zusammen statt in Hunderten winziger.
- Spieler mit wenig Speicher können `str_maxVehicleTextureRes` senken (Client-Konsole, Standard `1024`), um die Fahrzeugtexturen zu begrenzen, auf Kosten der Qualität.

## 4. Legacy und Enhanced

Für GTA V Legacy (Gen8) gemachte Assets müssen für FiveM for GTAV Enhanced (Gen9) konvertiert werden. Der **Alchemist** von Cfx (Windows 11, vom [Cfx Portal](https://portal.cfx.re/)) konvertiert einen Ordner mit Legacy-Assets und kann auch mit alten Tools erstellte Legacy-Assets bereinigen („refine“). Lege die konvertierten Dateien in `stream_enhanced/`.

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| Auto oder Prop unsichtbar oder nur mit niedriger Detailstufe | Überdimensioniertes Asset: Verkleinere seine Texturen. |
| Texturen poppen beim Fahren ein und aus | Zu viel gestreamter Speicher um den Spieler: Optimiere zuerst die größten `.ytd`-Dateien. |
| Zwei verschiedene Modelle erscheinen für denselben Namen | Zwei Resources streamen eine Datei mit demselben Namen: Benenne eine um oder entferne sie. |
| Änderungen nicht sichtbar | `refresh`, die Resource neu starten und neu verbinden (Clients cachen gestreamte Dateien). |
| Asset funktioniert auf Legacy, nicht auf Enhanced | Nicht konvertiert: Schicke es durch den Alchemist und nutze `stream_enhanced/`. |

## Nächste Schritte

- [Asset-Tools](asset-tools.md).

<small>Quellen: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Abgerufen am 2026-12-13.</small>
