---
title: "Karten und MLOs hinzufügen"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 7
permalink: "/de/fivem/tutorials/maps.html"
description: "Karten verändern die Welt: neue Gebäude, Props, Straßen oder MLOs (eigene Interiors, die du betreten kannst). Wie Fahrzeuge sind sie Resources mit einem…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Karten und MLOs hinzufügen

Karten verändern die Welt: neue Gebäude, Props, Straßen oder **MLOs** (eigene Interiors, die du betreten kannst). Wie Fahrzeuge sind sie Resources mit einem `stream`-Ordner.

## Die Dateien

| Datei | Rolle |
|---|---|
| `.ymap` | Platzierung: welche Objekte wohin kommen, Entities, LOD-Distanzen, Timecycle-Zonen |
| `.ytyp` | Archetypen: Definitionen der Objekte und, bei einem MLO, des Interiors (Räume, Portale) |
| `.ydr` / `.ydd` / `.yft` | Modelle |
| `.ytd` | Texturen |
| `.ybn` | Kollisionen (ohne sie fällst du durch den Boden) |
| `.ymf` (optional) | Manifest der Karten-Abhängigkeiten, meist `_manifest.ymf` |

{: .note }
**Hinweis:** FiveM liest auch `.ymap`- und `.ytyp`-Dateien, die als rohes XML gespeichert sind, solange die Datei `name.ymap` heißt (kein `.xml` am Ende). Der Parser des Spiels liest sie, daher kann das Verhalten leicht von CodeWalker abweichen.

## 1. Die Resource bauen

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

Die meisten Karten brauchen nicht mehr: `.ytyp`-Dateien in `stream/` werden automatisch geladen. Manche Packs verlangen eine explizite Zeile wie `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: Folge dem Manifest des Autors.

## 2. Starten

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Karten-Resources müssen nur gestartet werden; Spieler müssen sich neu verbinden, um Änderungen zu sehen, die vorgenommen wurden, während sie auf dem Server waren.

## 3. IPLs und Interiors des Spiels

Viele Interiors von GTA V (Apartments, Büros, Bunker, Nachtclubs, North Yankton…) werden nicht standardmäßig geladen. Es sind **IPLs**, die mit `RequestIpl` geladen werden (Liste und Loader-Code auf unseren [IPL-Seiten](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) lädt die fehlenden Teile der Karte und lässt dich viele Interiors aus Story-Modus und Online aus deinen eigenen Resources heraus gestalten:

1. Lade das neueste Release herunter und kopiere den Ordner `bob74_ipl` nach `resources/`.
2. Füge `ensure bob74_ipl` in die `server.cfg` ein, vor den Karten, die dieselben Orte verändern.

{: .warning }
**Achtung:** Ein eigenes MLO an einer Stelle, an der schon ein Spiel-Interior oder eine IPL steht, führt zu Löchern, Flackern oder doppelten Wänden. Lies die README des MLOs: Oft steht dort, welche IPL du deaktivieren sollst (mit `RemoveIpl`) oder welche bob74_ipl-Option du ausschalten sollst.

## 4. Im Spiel prüfen

1. Gehe zu dem Ort (`/tp x y z` mit deinen Admin-Tools oder ein Wegpunkt).
2. Gehe hinein: Wände sollten massiv sein, Licht und Geräusche stimmig.
3. Achte in F8 auf Streaming-Warnungen.

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| Karte nicht sichtbar | Resource nicht gestartet, Dateien außerhalb von `stream/` oder `this_is_a_map` fehlt bei einer Karte, die es braucht. |
| Du fällst durch den Boden | Kollision `.ybn` fehlt oder ist nicht geladen; lade das vollständige Pack herunter. |
| Flackernde oder doppelte Gebäude | Zwei Karten bearbeiten denselben Ort, oder das Originalgebäude steht noch: Entferne eine davon oder die kollidierende IPL. |
| Interior dunkel oder leer | Das Spiel-Interior braucht seine IPL oder Entity Sets: Lade sie mit bob74_ipl oder `RequestIpl`. |
| Texturen unscharf oder fehlend in der Nähe der Karte | Überdimensionierte Texturen: siehe [Streaming und Asset-Limits](streaming.md). |
| Karte eines aktuellen Updates fehlt | Der [Game-Build](../basics/sv-enforcegamebuild.md) ist zu niedrig. |

## Nächste Schritte

- [Asset-Tools](asset-tools.md), um Karten zu bearbeiten oder zu erstellen (CodeWalker, Blender mit Sollumz).

<small>Quellen: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Abgerufen am 2026-12-13.</small>
