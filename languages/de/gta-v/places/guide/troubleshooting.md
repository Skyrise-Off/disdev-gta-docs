---
title: "Fehlersuche"
parent: "Entwicklerleitfaden"
grand_parent: "Orte"
nav_order: 5
permalink: "/de/gta-v/places/guide/troubleshooting.html"
description: "Wenn ein Interior schwarz, leer, ohne Boden, flackernd oder „durcheinander“ ist, liegt die Ursache fast immer in einer kurzen Liste. Diese Seite nennt…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Fehlersuche

Wenn ein Interior schwarz, leer, ohne Boden, flackernd oder „durcheinander“ ist, liegt die Ursache fast immer in einer kurzen Liste. Diese Seite nennt zuerst die Symptomtabelle, dann die Prüfungen in der Reihenfolge, in der die Ursache am schnellsten gefunden wird.

> Nur Ursachen, die wir in den Spieldaten, den FiveM-Docs oder laufendem Code verifiziert haben, werden als Fakt genannt. Plausible, aber unbestätigte Ursachen sind mit **wahrscheinlich** markiert. Lücken sind mit **noch nicht verifiziert** markiert.

## Symptomtabelle

| Symptom | Verifizierte oder wahrscheinliche Ursache | Prüfung | Lösung |
|---|---|---|---|
| Interior ist **schwarz oder leer**, keine Props | Game-Build für dieses Pack zu alt | Client-`GetGameBuildNumber()` gegen die Pack-Tabelle (Seite 1) | `sv_enforceGameBuild` auf mindestens den Build des Packs erhöhen oder das Interior in älteren Builds ausblenden |
| Dasselbe | Die IPL wurde nie angefordert oder von einem anderen Script entfernt | `IsIplActive(name)` in der F8-Konsole | Anfordern; herausfinden, wer sie entfernt (siehe „zwei IPL-Resources“) |
| Dasselbe | Interior streamt noch | `IsInteriorReady(interior)` ist `false` | Warten und erneut versuchen. DisDev IPL versucht es alle 250 ms bis zu 20 s, solange der Spieler nah ist |
| Dasselbe | Du hast das Interior an der falschen Koordinate abgefragt | `GetInteriorAtCoords` liefert `0` | Einen Punkt in der Mitte eines Raums nutzen |
| Dasselbe, nur nach einem **Spiel-Update** | Eine fest eingetragene Interior-ID passt nicht mehr | Deinen Code nach numerischen IDs durchsuchen | Die ID zur Laufzeit ermitteln (wahrscheinliche Ursache derselben Berichte bei einem anderen Loader, Recherche-Notizen von DisDev IPL, §2.6 Punkt 1; wahrscheinlich, nicht bewiesen) |
| Props oder Möbel **fehlen**, Wände kahl | Entity Sets nicht angewendet oder angewendet, bevor das Interior bereit war | `IsInteriorEntitySetActive(interior, set)` | Nach `IsInteriorReady` anwenden, dann einmal `RefreshInterior` |
| **Zwei Styles übereinander** | Eine exklusive Gruppe wurde halb eingeschaltet gelassen | Die aktiven Sets der Gruppe auflisten | Die anderen ausschalten (Seite 3) |
| **Falsche Farbe** oder kein Tint | Set beim Färben nicht aktiv, falscher Typ übergeben oder Index außerhalb des Bereichs | Der Set-Name ist ein String; der Index liegt im Bereich des Interiors | Aktivieren, dann `SetInteriorEntitySetColor`, dann Refresh |
| **Loch in der Karte**, Boden fehlt, Gebäude nur halb da | Die Fix-IPLs der Basiskarte sind nicht geladen oder eine „Remove“-IPL wurde ohne ihren Ersatz angewendet | Mit der Basis-Fix-Liste eines bekannten Loaders vergleichen (`gtav/base.lua`, dessen Manifest-Kommentar „Base IPLs to fix holes“ sagt) | Die Fix- und LOD-IPLs des Packs laden; Remove und Ersatz zusammenhalten (Seite 2) |
| **Doppeltes Gebäude**, duplizierte Props, alte Fassade durch die neue sichtbar | Die IPLs des ursprünglichen Zustands sind noch geladen | `IsIplActive` für jede IPL des alten Zustands | Die IPLs des alten Zustands entfernen (Seite 2, „Remove-IPLs“) |
| Kaputte LODs in der Nähe einer Villa | Die „generic“-IPL der Villa ist noch geladen, wenn du nah bist | Entfernung zur Villa | Innerhalb von etwa 200 m entfernen, jenseits davon wieder anfordern (Seite 2) |
| **Fassade flackert** oder verdeckt das Interior (Agenturen von The Contract) | Ein Fassadenmodell überdeckt das Interior und muss ausgeblendet werden | Du bist drinnen und die Fassade wird noch gezeichnet | `EnableExteriorCullModelThisFrame(model)` und `DisableOcclusionThisFrame()` in jedem Frame, nur solange du drinnen bist (siehe unten) |
| Flackern nach dem Wechsel eines Styles | **Wahrscheinlich:** `RefreshInterior` wurde oft aufgerufen oder ein alter Zustand ist noch geladen | Deine `RefreshInterior`-Aufrufe zählen | Ein Refresh pro Stapel; zuerst die alte IPL entfernen |
| **Fehlende Texturen**, weiße oder untexturierte Props | **Noch nicht verifiziert:** nicht genug verifizierte Belege, um eine Ursache zu nennen. Berichte im Tracker eines Loaders betreffen LODs und Texturen nach neuen Builds (Issues 123, 185, 187, 189, 192 dieses Projekts, Recherche-Notizen von DisDev IPL, §2.7) | Ist die IPL `*_lod` / `*_legacy_fixes` des Packs vorhanden? **Wahrscheinlich** | Die LOD- und Fix-IPLs des Packs laden; auf dem genauen Build testen |
| Schild oder Namensbildschirm ist **leer** | Render Target nicht registriert/verknüpft, Movie nicht geladen oder Zeichnen findet außerhalb des Interiors statt | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Rezept 5 auf Seite 4 befolgen |
| Archetyp **DIFFERENT** im Debug-Panel von DisDev IPL | Ein eigenes MLO wird an demselben Ort gestreamt (siehe unten) | Panelzeile `archetype <name> - DIFFERENT (custom MLO?)` | Eines von beiden den Ort besitzen lassen; DisDev IPL lässt das Interior unangetastet |
| **Zwei IPL-Resources** laufen | Beide laden und stylen dieselben Interiors und machen sich gegenseitig rückgängig | Serverkonsole, Resource-Liste | Alle bis auf eine stoppen (siehe unten) |
| Funktioniert auf Legacy, nichts auf **Enhanced** | Der Inhalt ist nicht im Enhanced-Build, oder eine Datei liegt in `stream` | Die Plattform erkennen (Seite 1) | Nur für Enhanced bestimmte Dateien in `stream_enhanced` mitliefern ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetyp „DIFFERENT“: ein eigenes MLO sitzt auf einem Spiel-Interior

Ein Karten-Pack kann sein eigenes Interior genau dort streamen, wo ein Spiel-Interior liegt. Dann liefert `GetInteriorAtCoords` **dessen** Handle, und die Entity Sets des Spiels darauf anzuwenden bringt nichts (oder macht es kaputt).

DisDev IPL prüft den Archetyp des gefundenen Interiors gegen den erwarteten:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Schlägt die Prüfung fehl, **lässt die Resource dieses Interior unangetastet** und gibt zurück, was sie dort geladen hat (`client/apply.lua`: `isOurs`, `markConflict`). Ist der Archetyp eines Eintrags unbekannt, wird die Prüfung übersprungen, damit es nie einen Fehlalarm gibt.

So siehst du es: Das Debug-Panel von DisDev IPL (standardmäßig aus; `setr disdev_ipl_debug true` in der `server.cfg`, dann der Befehl `/ipldebug`, der das ACE `command.ipldebug` braucht) gibt ID, Archetyp, Hash, aktive Sets und Build aus und hängt `DIFFERENT (custom MLO?)` an, wenn der Archetyp nicht der erwartete ist.

Um dasselbe in deinem eigenen Script zu tun, notiere den Archetyp-Hash des Spiel-Interiors einmal (gib `GetInteriorLocationAndNamehash` darin auf einem unveränderten Server aus) und vergleiche zur Laufzeit. Du kannst ein Interior auch per ID mit `Config.Disabled` in DisDev IPL überspringen.

Typische Konstellationen, in denen das passiert: ein MLO für Polizeiwache, Autohaus oder Krankenhaus, das das des Basisspiels ersetzt. Im Tracker eines Loaders gibt es viele solche Berichte (Recherche-Notizen von DisDev IPL, §2.7, „Conflits avec des MLO“).

## Zwei IPL-Resources gleichzeitig

Zwei Resources, die beide IPLs anfordern und entfernen und für dieselben Interiors Entity Sets umschalten, machen sich gegenseitig die Arbeit zunichte, in einer Reihenfolge, die vom Startzeitpunkt abhängt: Die Ergebnisse ändern sich von einem Neustart zum nächsten.

- DisDev IPL prüft beim Start und wenn irgendeine Resource startet auf diese genauen Resource-Namen: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, und gibt eine Warnung `<name> is also running: both will fight over the same interiors. Stop one of them.` aus (`server/conflicts.lua`). Es stoppt sie **nicht**, und ein umbenannter Ordner wird nicht erkannt. Nur der Name `bob74_ipl` wurde als Resource verifiziert; die anderen Namen stammen aus Community-Listen und müssen noch einmal geprüft werden (Recherche-Notizen von DisDev IPL, §2.8).
- **Tu Folgendes:** Betreibe genau einen IPL-Loader. Entferne den anderen aus der `server.cfg` (`ensure`) und starte neu.
- Eine Resource, die vom anderen Loader **abhängt** (eine aus der Liste wird als Erweiterung von `bob74_ipl` beschrieben), lässt sich nicht einfach stoppen; lies zuerst ihre eigenen Hinweise.
- Kein IPL-Loader, aber verwandt: jedes Script, das `RemoveIpl` für Namen aufruft, die du ebenfalls anforderst.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) sagt dir, ob eine andere Resource läuft (`started`, `starting`).

## Build zu alt

Bei einem Client mit einem älteren Build existiert ein Interior eines neueren Packs unter Umständen gar nicht. DisDev IPL vergleicht das `minBuild` des Interiors mit dem Build (Client: `GetGameBuildNumber()`, Server: `sv_enforceGameBuild`) und:

- tut für dieses Interior nichts (kein halb geladener Zustand, kein Lua-Fehler);
- meldet einmal in der Serverkonsole: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- führt es als nicht verfügbar mit dem Grund `needs_build` auf (`ListInteriors` und `GetInterior` liefern es zurück).

Lösung: `sv_enforceGameBuild <build>` in der `server.cfg` setzen (nur beim Start, „can not be changed at runtime“, [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) und neu starten.

## Fassaden-Culling (Agenturen von The Contract und Ähnliches)

Wenn ein Fassadenmodell ein Interior überdeckt, sag dem Renderer in jedem Frame, solange der Spieler drinnen ist:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Führe das in einem Thread aus, der **nur existiert, solange der Spieler in diesem Interior ist** (Seite 4, Rezept 3). DisDev IPL nutzt dafür pro Katalogeintrag einen Tag `exteriorCull:<model>`. Ein anderer Loader führt dieselbe Schleife mit `Wait(0)` aus, solange der Spieler am Ort ist, und genau das solltest du vermeiden.

> **Noch nicht verifiziert:** Die Fassadenmodellnamen pro Agentur stehen in `data/mpsecurity.json` von DisDev IPL; wir haben sie hier nicht aufgelistet, weil sie nur für diesen DLC gelten.

## Schnelle Diagnosereihenfolge

1. Ist der Build hoch genug? (Client-`GetGameBuildNumber()`)
2. Ist die IPL aktiv? (`IsIplActive`)
3. Bekommst du ein Interior? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Ist es das richtige Interior? (`GetInteriorLocationAndNamehash`, den Hash vergleichen)
5. Sind die Sets an? (`IsInteriorEntitySetActive`)
6. Ändert eine andere Resource es? (Resource-Liste; nur ein Loader)

## Häufige Fehler

- **Die Sets debuggen, bevor geprüft wurde, ob das Interior das richtige ist.**
- **Annehmen, das Problem sei auf jedem Client dasselbe.** Legacy- und Enhanced-Clients sowie Clients mit unterschiedlichen Builds können sich unterscheiden.
- **Einen Konflikt „beheben“, indem man alles zweimal lädt.** Stoppe stattdessen eine der beiden Resources.
- **Den Fehler stummschalten, statt den Build zu prüfen.** Ein fehlendes Pack ist eine Konfigurationstatsache, kein Fehler im Script.
- **Das Debug-Tool in der Produktion angelassen**; das von DisDev IPL ist standardmäßig aus und kostet im ausgeschalteten Zustand nichts.

## Quellen

- Natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Quellcode von DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Design-Notizen von DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, nur gelesen): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
