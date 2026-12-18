---
title: "Leistung und gute Praxis"
parent: "Entwicklerleitfaden"
grand_parent: "Orte"
nav_order: 6
permalink: "/de/gta-v/places/guide/performance.html"
description: "Ein Interior-Script sollte nichts kosten, wenn niemand in der Nähe eines Interiors ist, wenig, wenn jemand dort ist, und die Welt so hinterlassen, wie es…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Leistung und gute Praxis

Ein Interior-Script sollte nichts kosten, wenn niemand in der Nähe eines Interiors ist, wenig, wenn jemand dort ist, und die Welt so hinterlassen, wie es sie vorgefunden hat, wenn es stoppt. Diese Seite listet die Regeln auf, jeweils mit dem Code-Muster, das ihnen folgt.

> Die Zahlen unten stammen aus den eigenen Design-Zielen von DisDev IPL und einem Offline-Benchmark seines Watcher-Ticks, nicht aus einer veröffentlichten Messung im Spiel. Die `resmon`-Werte im Spiel stehen noch aus (**noch nicht verifiziert**, in den Design-Notizen von DisDev IPL aufgeführt). Nutze `resmon` auf deinem eigenen Server zur Bestätigung.

## Die Regeln

### 1. Null Kosten im Leerlauf

Der Standardzustand eines Interior-Scripts ist Schlaf. Eine Schleife, die in jedem Frame aufwacht, um zu fragen „bin ich in der Nähe von etwas?“, ist die übliche Ursache einer teuren Resource.

- **Kein `Wait(0)`, außer in diesem Frame wird etwas gezeichnet.** Ein Schild zeichnen, eine Fassade ausblenden und ähnliche Natives pro Frame sind legitim; Positionsprüfungen nicht.
- **Lange schlafen, wenn man weit weg ist.** DisDev IPL schläft 1500 ms, wenn in den 9 Rasterzellen (je 256 m) um den Spieler kein Interior liegt, und liest nur diese Zellen (`client/watcher.lua`). Ein Offline-Benchmark dieses Ticks maß etwa 0,006 ms pro Tick, also etwa 0,00 ms in `resmon` (`AUDIT-PERF.md`).
- **Nur kürzer schlafen, solange etwas lädt**: 250 ms in der Nähe eines Interiors, das das Spiel noch nicht fertig geladen hat, höchstens 20 s, dann zurück in den Leerlauf.
- **Gar keine Schleife, wenn nichts konfiguriert ist.** Ein Schild-Thread startet nur, wenn ein Schildtext gesetzt ist; der Culling-Thread existiert nur für Einträge, die ihn brauchen.

### 2. Arbeit pro Frame nur drinnen

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Ohne diese Prüfung zeichnet eine Schleife, die nur nach Entfernung freigegeben wird, weiter, während der Spieler innerhalb des Radius auf der Straße steht (Seite 4, Rezept 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Die Differenz anwenden, einmal refreshen

- Vergleiche den Zielzustand mit `IsInteriorEntitySetActive` und ändere nur, was sich unterscheidet (Seite 3).
- Ein `RefreshInterior(interior)` pro Stapel und keines, wenn sich nichts geändert hat.
- Serverschreibvorgänge bündeln: höchstens ein Schreiben ins State Bag pro Tick oder alle 250 ms, egal wie viele Änderungen es gab (Seite 4, Rezept 2).
- Ein Aufruf, der nichts ändert, sollte sofort zurückkehren und nichts veröffentlichen (die API von DisDev IPL ignoriert einen Aufruf, der nichts ändert; README).

### 4. Nicht laden, was der Spieler nicht sehen kann

- Halte weit entfernte Szenen standardmäßig aus (North Yankton, die Insel Cayo Perico: `northyankton = false`, `cayoperico = false` in `config.lua`).
- Fordere Entity Sets, Tints und Timecycles **nur an, wenn der Spieler in der Nähe ist** (die IPLs selbst werden früh angefordert und vom Spiel nach Entfernung gestreamt; Sets werden bei der Annäherung angewendet). So ist `client/watcher.lua` und `client/apply.lua` entworfen.
- Überspringe Interiors, die der Build nicht anzeigen kann (Seite 1). Fordere nie ein fehlendes Pack an.

### 5. Entladen und zurückgeben

Alles, was du registrierst, muss beim Verlassen oder beim Stopp der Resource zurückgegeben werden.

| Du hast genommen | Zurückgeben mit |
|---|---|
| Ein Render Target | `ReleaseNamedRendertarget(name)`, nur wenn du es registriert hast, und wenn sein letzter Nutzer aufhört (Seite 4) |
| Einen Scaleform-Movie | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Ein Modell, das du angefordert hast | `SetModelAsNoLongerNeeded(hash)` |
| Ein Objekt, das du erzeugt hast | `DeleteObject` / in `onResourceStop` löschen |
| Eine IPL, die du entfernt hast (ein „alter Zustand“) | `RequestIpl(name)` erneut, wenn dein Zustand ausgeschaltet wird (`client/apply.lua`: `removedIpls`) |
| Eine IPL, die du angefordert hast | `RemoveIpl(name)`, wenn sie nicht mehr gewollt ist, und nur Namen, die du angefordert hast |
| Einen Thread | Ein `stop`-Flag, das der Thread liest; beim Verlassen setzen |
| Ein Welt-Flag, das für einen Ort gesetzt wurde | Das inverse Flag (die Minimap von Insel und Prolog in DisDev IPL wird nur aktiviert, solange der Spieler in der Nähe ist, und danach ausgeschaltet, `client/specials.lua`) |

Mache beim Stopp der Resource deine Änderungen rückgängig (`onResourceStop`): DisDev IPL stoppt seine Schilder und gibt zurück, was es geändert hat (`Watcher.stop`, `Signage.stopAll`).

> **Noch nicht verifiziert:** Ob das Spiel selbst ein Interior entlädt und neu lädt, wenn der Spieler geht, ist in unseren Quellen nicht dokumentiert. DisDev IPL nimmt an, dass es das kann („the game may unload it“), und wendet es bei der Rückkehr erneut an. Mach es genauso und cache den Zustand von Entity Sets nicht über einen Besuch hinaus.

### 6. Persistenz

Der **Server** besitzt den gewählten Zustand, der **Client** zeigt ihn nur an.

- Speichere die Auswahl serverseitig: DisDev IPL nutzt den Key-Value-Store der Resource, einen Schlüssel pro geändertem Interior, in der Größe begrenzt (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Für einen kleinen Zustand ist kein SQL nötig; nutze deine Datenbank, wenn der Zustand zu einem Spieler oder einer Immobilie gehört.
- Validiere, was du zurücklieest: Unbekannte IDs und ungültige Werte werden ignoriert, fehlerhafte Schlüssel gelöscht (`Persist.readAll`).
- Speichere **nicht** bei jeder Änderung in einer Serie. Debounce, oder speichere nur Schlüssel, die vom Standard abweichen.
- Ein Client entscheidet nie über den gespeicherten Zustand.

### 7. Ein guter Nachbar sein

- **Ein IPL-Loader pro Server** (Seite 5).
- **Fasse keine IPLs an, die du nicht angefordert hast.** Führe dein eigenes Set.
- **Keine Spieldateien in deiner Resource.** DisDev IPL liefert keine Rockstar-Datei mit: IPLs, Interiors und Entity Sets werden per Name aus dem eigenen Spiel des Spielers geladen.
- **Mach Tests nicht zum Teil des ausgelieferten Clients**; halte das Debug-Tool standardmäßig aus und im ausgeschalteten Zustand kostenlos (DisDev IPL: Es läuft kein Thread, wenn `disdev_ipl_debug` aus ist).
- **Dokumentiere jeden Namen, den du nutzt** (IPL, Set, Archetyp) mit dem Build, den er braucht, damit der nächste Entwickler nicht raten muss.

## Messen

- `resmon true` in der F8-Konsole öffnet den Resource-Monitor (Aufruf `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); der Client muss im Entwicklermodus sein). Sieh dir die CPU-Spalte deiner Resource an, während du auf der Straße, an der Tür und drinnen stehst.
- Teste eine Serie (40 Style-Wechsel hintereinander), um zu sehen, was die Änderungen kosten, nicht nur den Dauerzustand. Das ist der Plan, den das Performance-Audit von DisDev IPL vorschreibt.

> **Noch nicht verifiziert:** Der Audit-Plan nutzt auch den Befehl `profiler` für eine Ansicht auf Funktionsebene. Dieser Befehl steht nicht in unseren lokalen FiveM-Docs, daher wird er hier nicht beschrieben; prüfe die offiziellen Docs, bevor du ihn ergänzt.

## Häufige Fehler

- **`Wait(0)`, um die Position zu erkennen.** Frage langsam ab und gib Arbeit pro Frame frei.
- **Jedes Interior des Katalogs in jedem Tick prüfen** statt der Zellen um den Spieler.
- **Ein Refresh pro Set** statt pro Stapel.
- **Den vollständigen Zustand jedes Mal neu laden, wenn sich der Spieler bewegt.** Wende die Differenz an.
- **Ein Render Target, einen Movie, ein Modell oder einen Thread leaken**, wenn der Spieler geht oder die Resource stoppt.
- **IPLs entfernen, die du nicht angefordert hast**, um „aufzuräumen“.
- **Den gespeicherten Zustand vom Client schreiben** oder bei jedem Tastendruck speichern.
- **Nur zur Laufzeit gültige Werte persistieren** (Handles, Thread-IDs). Persistiere nur Namen und Auswahlen.

## Quellen

- Quellcode von DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Design-Notizen von DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
