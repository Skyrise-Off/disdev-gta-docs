Die Programme, mit denen die Community GTA-V-Assets öffnet, bearbeitet und erstellt, und wofür jedes gut ist. Weitere Links unter [Entwickler-Tools](../tools.md).

| Tool | Wofür | Preis, Lizenz |
|---|---|---|
| **CodeWalker** | Spieldateien erkunden (RPF Explorer), die Karte in 3D ansehen und bearbeiten, Props platzieren, `.ymap`/`.ytyp` bearbeiten, Texturen ansehen und bearbeiten, XML exportieren und importieren | Kostenlos, Open Source (GitHub); Releases und Nametables auf seinem Discord |
| **OpenIV** | Spielarchive durchsuchen und extrahieren, Modelle und Texturen ansehen, `.ytd` und Meta-Dateien bearbeiten | Kostenloser Download, Closed Source; letztes Release 4.1 (Januar 2022) |
| **Blender + Sollumz** | Modelle erstellen oder ändern (Fahrzeuge, Props, MLOs, Kleidung), Kollisionen und LODs und sie in GTA-Formaten exportieren | Beide kostenlos; Blender GPL, Sollumz ist ein Open-Source-Add-on für Blender (GitHub) |
| **Alchemist** (Cfx) | Legacy-Assets für FiveM for GTAV Enhanced konvertieren und alte Legacy-Assets reparieren („refine“) | Kostenlos, Windows 11, vom Cfx Portal |
| **Catalyst** (Cfx) | Partikeleffekte (`.ypt`) als Node-Graphen mit Live-Vorschau erstellen, für Legacy und Enhanced | Von Cfx |
| **Cloth-Tools** (grzyClothTool, durty-cloth-tool) | Add-on-Kleidungs-Packs und ihre `.ymt` bauen | Community-Tools; lies jeweils die Lizenz |

## Einen Arbeitsbereich einrichten (Cfx-Assets-Handbuch, Teil 1)

1. **CodeWalker:** Lade das neueste Release von seinem Discord (`#releases`) herunter, entpacke es, starte *CodeWalker RPF Explorer*, verweise ihn auf deinen GTA-V-Ordner und aktiviere *Options → Start in Edit Mode*. Lade die verlinkte aktualisierte `nametables.rpf` herunter, damit Asset-Namen aufgelöst werden.
2. **Blender:** Installiere das aktuelle Release von [blender.org](https://www.blender.org/download/).
3. **Sollumz:** Lade `Sollumz.zip` von den [Releases](https://github.com/Sollumz/Sollumz/releases) herunter, dann in Blender *Edit → Preferences → Get Extensions → Install from Disk*. Akzeptiere die optionale native Bibliothek, wenn danach gefragt wird: Sie ermöglicht direkten binären Import und Export.

!warning Arbeite an Kopien. Bearbeite nie die RPF-Archive der GTA-V-Installation, mit der du FiveM spielst: FiveM streamt deine Änderungen aus Resources, und eine veränderte Spielinstallation kann Probleme machen oder markiert werden. Exportiere, was du brauchst, bearbeite es und lege das Ergebnis in den Ordner `stream/` einer Resource.

!note OpenIV und CodeWalker lesen die Spieldateien für dich; die Assets, die du extrahierst, gehören weiterhin Rockstar Games. Teile deine eigenen Werke, nicht die Dateien des Spiels.

## Welches Tool für welche Aufgabe

| Aufgabe | Tool |
|---|---|
| Den Namen und die Position eines Props finden | CodeWalker (Weltansicht, Auswahl) |
| Eine überdimensionierte Textur verkleinern | Textur-Editor von CodeWalker oder OpenIV (siehe [Streaming und Asset-Limits](streaming.md)) |
| Objekte auf der Karte verschieben oder hinzufügen | CodeWalker (ymap-Bearbeitung), dann die `.ymap` in einer Resource speichern |
| Ein MLO oder ein neues Modell bauen | Blender + Sollumz, dann CodeWalker zum Platzieren |
| Ein Kleidungs-Pack erstellen | Blender + Sollumz für die Modelle, ein Cloth-Tool für das Pack |
| Legacy-Assets auf Enhanced laufen lassen | Alchemist |

## Nächste Schritte

- [Karten und MLOs hinzufügen](maps.md), [Fahrzeuge hinzufügen](vehicles.md), [Kleidung hinzufügen](clothing.md).
