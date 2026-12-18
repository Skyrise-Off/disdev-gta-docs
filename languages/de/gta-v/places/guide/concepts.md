---
title: "Konzepte"
parent: "Entwicklerleitfaden"
grand_parent: "Orte"
nav_order: 1
permalink: "/de/gta-v/places/guide/concepts.html"
description: "In jedem Thread zu IPLs oder Interiors begegnen dir sechs Begriffe: IPL, Interior, Entity Set, MLO, ytyp und Archetyp. Sie zu verwechseln ist die häufigste…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Konzepte

In jedem Thread zu IPLs oder Interiors begegnen dir sechs Begriffe: IPL, Interior, Entity Set, MLO, ytyp und Archetyp. Sie zu verwechseln ist die häufigste Ursache für „bei mir läuft es, bei dir nicht“. Diese Seite gibt jedem Begriff eine genaue Bedeutung, zeigt, wie sie zusammenhängen, und endet mit den Regeln zum Game-Build, die entscheiden, ob ein Interior überhaupt existiert.

> Nur verifizierte Fakten. Alles, was wir in den Spieldaten, den FiveM-Docs oder laufendem Code nicht bestätigen konnten, ist mit **noch nicht verifiziert** markiert.

## Das Vokabular

| Begriff | Was es ist | Wie du es aus Lua ansprichst |
|---|---|---|
| **IPL** | Eine benannte Kartendatei, die das Spiel nachlädt. Sie zu laden fügt Karteninhalt hinzu (oder entfernt ihn bei „Remove“-IPLs): eine Interior-Platzierung, eine Fassade, Props, einen LOD-Fix. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (Client) |
| **Interior** | Ein Laufzeitobjekt, das das Spiel aus einer Interior-Definition der Karte baut. Du verweist darauf mit einer Ganzzahl, der **Interior-ID** (ein Handle). `0` heißt „keines / draußen“. | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (Client) |
| **Raum** | Eine Unterteilung eines Interiors (Wohnzimmer, Bad). Räume haben innerhalb eines Interiors einen Index und einen Namens-Hash. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity Set** | Eine benannte Gruppe von Props, Wänden oder Möbeln, die zu einem Interior gehört und zur Laufzeit ein- oder ausgeschaltet werden kann (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | „Map LOcation“-Interior: das Dateiformat eines Interiors mit Räumen, Portalen und eigener Kollision. Die Interiors von Rockstar sind MLOs; ebenso die, die du bei Kartenerstellern kaufst. | Du rufst es nicht auf; du streamst es (Ordner `stream/` einer Resource) |
| **ytyp / Archetyp** | Eine `.ytyp`-Datei deklariert **Archetypen**: die Definitionen (Name, Modell, Flags), mit denen das Spiel Kartenobjekte baut, auch ein MLO. Eine Kartenplatzierung (`.ymap` oder eine IPL) verweist dann über den Namen auf einen Archetyp. | `GetInteriorLocationAndNamehash` liefert den Archetyp-Namens-Hash eines Interiors |

Das FiveM-Asset-Handbuch beschreibt dieselbe Beziehung zwischen ytyp und Archetyp aus Sicht des Kartenerstellers: Eine ytyp wird im Tool angelegt, Archetypen werden hinzugefügt, und platzierte Entities wählen einen Archetyp über den Namen ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Wie sie zusammenhängen

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

Die Paarung „IPL-Name + Archetyp-Name“ oben stammt aus dem Eintrag `biker.clubhouse.1` des DisDev-IPL-Katalogs (`mpbiker.json`: `ipls.base` und `archetype`), der gegen das Spiel geprüft wurde. Die IPL-Listendaten tragen auch den MLO-Namen jeder Platzierungs-IPL (Design-Notizen von DisDev IPL, §1, Quelle D1).

## Interior-ID gegenüber Raum

Die **Interior-ID** identifiziert das gesamte Interior. Ein **Raum** existiert nur relativ zu einem Interior:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Angepasst nach dem Beispiel in [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) und `GetInteriorRoomName.md`.)

Räume sind wichtig für Effekte auf Raumebene wie einen Timecycle-Modifier: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` und dann `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Schreibe nie eine Interior-ID fest in den Code.** Die DisDev-IPL-Recherche hat den Code des meistgenutzten Loaders gelesen und IDs gefunden, die als Literale geschrieben waren (`interiorId = 246273`). Die IDs hängen vom Build und von der Ladereihenfolge ab, und im Issue-Tracker des Loaders gibt es Berichte über kaputte Interiors nach neuen Game-Builds (Issues 183 und 186 dieses Projekts). Die wahrscheinliche Ursache sind diese Literale (Design-Notizen von DisDev IPL, §2.6 Punkt 1 und §2.7; „wahrscheinlich“, nicht bewiesen). Ermittle die ID zur Laufzeit mit `GetInteriorAtCoords(x, y, z)` und einer Koordinate, die im Interior liegt (siehe Seite 3).

## Warum manche Interiors ohne jede IPL existieren

Nicht jedes Interior wird von einer IPL eingeschaltet. Zwei Fälle sind verifiziert:

1. **Interiors, die Teil der Basiskarte sind.** Die Häuser der drei Protagonisten, die Garage des ersten und weitere haben keine IPL, die man anfordern müsste. Im DisDev-Katalog sind das Einträge mit leerer IPL-Liste (`"ipls": { "base": [], "byStyle": {} }`) und nur einem Archetyp (`v_michael`, `v_franklinshouse`, `v_trevors`...) in `data/basegame.json`. Sie existieren, sobald die Welt gestreamt wird; die Entity Sets darin lassen sich trotzdem umschalten.
2. **Interiors, die eine eigene MLO-Resource hinzufügt.** Eine Karten-Resource, die eine `.ytyp` und eine `.ymap` streamt, erzeugt ihr Interior ohne jede IPL (es steht nicht in der IPL-Liste des Spiels). Siehe Seite 5 dazu, was passiert, wenn ein solches MLO dort steht, wo ein Spiel-Interior wäre.

Umgekehrt kann ein Katalogeintrag **gar kein Entity Set** haben und nur aus IPLs bestehen (eine Fassade, ein Schild, ein Karten-Fix). Der DisDev-Code behandelt das, indem er in diesem Fall kein Interior-Handle anfragt.

> **Noch nicht verifiziert:** die genaue interne Regel, nach der das Spiel ein Interior aus einer Platzierung instanziiert (Entfernung, Streaming-Priorität). In unseren Quellen nicht dokumentiert; das beobachtete Verhalten steht auf Seite 2.

## Build-Anforderungen: `minBuild`, Legacy und Enhanced

Jeder DLC fügt Interiors hinzu. Ein FiveM-Server wählt mit `sv_enforceGameBuild` den Game-Build, mit dem die Clients laufen, und „jeder Build enthält alle Inhalte und Änderungen der vorherigen Builds“ ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Ein Interior, das ein Pack einführt, braucht also **mindestens** den Build dieses Packs:

| `sv_enforceGameBuild` | Pack | Marketingname |
|---|---|---|
| 1 | base | Basisspiel ohne DLC |
| 1604 | mpchristmas2018 | Arena War (und alle Packs davor) |
| 2060 | mpsum | Summer Special (Casino und Casino-Heist-Inhalte eingeschlossen) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (kein Name in der FiveM-Tabelle) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Quelle: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` nennt auch 3323 und 3788 unter den möglichen FiveM-Werten ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), aber sie sind in dieser Tabelle keine Optionen für `sv_enforceGameBuild`. Der Wert 3717, den man in manchen Daten-Dumps und in einem Manifest-Kommentar eines Loaders sieht, ist keine Server-Option (Design-Notizen von DisDev IPL, §3).

So liest du den Build in einem Script:

| Seite | Aufruf | Ergebnis |
|---|---|---|
| Client | `GetGameBuildNumber()` | Der laufende Build. Vergleiche mit `>=`: Es gibt interne Builds, die höher sind als die öffentlichen (Recherche-Notizen von DisDev IPL, §3). |
| Server | `GetGameBuildNumber()` | Immer `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Lies stattdessen die Convar: `GetConvarInt('sv_enforceGameBuild', 0)`, wobei `0` oder nicht gesetzt den Standard-Build von FiveM bedeutet (1604 in `shared/build.lua` von DisDev IPL). |

`GetConvarInt` ist in [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2) dokumentiert.

### Legacy gegenüber Enhanced

FiveM for GTA V Enhanced unterstützt nur den neuesten Build (zum Zeitpunkt des Schreibens The Kortz Center Heist); dieser Build wird standardmäßig geladen, und `sv_enforceGameBuild 1` lädt das Basisspiel ohne DLC. Ältere Builds der Tabelle gelten nur für Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), „Gamebuilds“; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Für Interiors heißt das: Auf Enhanced ist jedes Interior des neuesten Builds verfügbar, und eine Resource kann nur für Enhanced bestimmte gestreamte Dateien in einem Ordner `stream_enhanced` mitliefern, der auf Enhanced-Clients `stream` ersetzt (`legacy-vs-enhanced.md`, „stream_enhanced Folder“).

**In unseren Quellen gibt es kein offizielles Native „ist dieser Client Enhanced?“.** DisDev IPL erkennt es auf dem Client, indem es fragt, ob ein Modell, das nur im Enhanced-Pack existiert, in den Spieldaten vorhanden ist:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` ist in [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641) dokumentiert. Der Server kann die Spieldateien der Clients nicht sehen, daher nimmt er Legacy an und lässt jeden Client überspringen, was er nicht anzeigen kann.

> **Noch nicht verifiziert:** mit einem echten Enhanced-Client bestätigen, dass `s95` im neuesten Build noch die beste Sonde ist; DisDev IPL hat noch kein reines Enhanced-Interior gemeldet (Recherche-Notizen von DisDev IPL, §4).

## Häufige Fehler

- **„Interior“ und „IPL“ als dasselbe behandeln.** Eine IPL kann nur eine Fassade oder ein Fix sein; ein Interior kann ohne IPL existieren.
- **Eine Interior-ID fest eintragen**, die aus einer Koordinatenliste oder einem anderen Script kopiert wurde. Ermittle sie zur Laufzeit aus Koordinaten.
- **Ein DLC-Interior in einem Build anfordern, der es nicht hat.** Prüfe zuerst den Build. `GetInteriorAtCoords` liefert `0`, wenn an den Koordinaten kein Interior liegt ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); teste immer auf `0`, bevor du das Handle nutzt.
- **`GetGameBuildNumber()` auf dem Server aufrufen** und auf „Build 0“ schließen.
- **Den Build mit `==` vergleichen.** Nutze `>=`.
- **Annehmen, ein eigenes MLO und das Spiel-Interior könnten sich einen Ort teilen.** Das geht nicht; siehe Seite 5.

## Quellen

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- DisDev-IPL-Quellcode (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) und Design-Notizen von DisDev IPL
