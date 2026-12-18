---
title: "DisDev IPL verwenden"
parent: "Entwicklerleitfaden"
grand_parent: "Orte"
nav_order: 7
permalink: "/de/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL ist eine eigenständige Resource (kein Framework, keine Abhängigkeit), die GTA-V- und GTA-Online-Interiors und Kartenzustände aus einem Katalog…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# DisDev IPL verwenden

DisDev IPL ist eine eigenständige Resource (kein Framework, keine Abhängigkeit), die GTA-V- und GTA-Online-Interiors und Kartenzustände aus einem Katalog lädt, Style-Auswahlen vom Server synchronisiert und eine kleine Menge an Exports bereitstellt. Wenn du das Laden, die Reihenfolge, die Konflikterkennung und die Synchronisierung aus den Seiten 2 bis 6 lieber nicht selbst schreiben willst, kannst du sie die Arbeit erledigen lassen. Sie steht unter der MIT-Lizenz.

Diese Seite ist eine Kurzreferenz. Die vollständige Interior-Liste sowie die Styles und Koordinaten jedes Interiors stehen in der Dokumentation des DisDev-IPL-Repositorys.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Sie liefert keine Spieldatei mit: Jede IPL, jedes Interior und jedes Entity Set wird per Name aus dem eigenen Spiel des Spielers geladen. Sie ist nicht mit Rockstar Games oder Take-Two Interactive verbunden und nicht von ihnen unterstützt.

## Installation

1. Lege den Ordner `disdev-ipl` in `resources`.
2. Füge `ensure disdev-ipl` in die `server.cfg` ein, **nachdem du jeden anderen IPL-Loader gestoppt hast** (Seite 5).
3. Starte den Server. Die Konsole gibt eine Zeile aus, zum Beispiel `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Mehr ist nicht nötig. Die optionale `config.lua` enthält die zu ladenden Gruppen (`world`, `online`, `northyankton`, `cayoperico`), Auswahlen pro Interior, eine Liste von Interiors, die nie angefasst werden, Persistenz und Schilder. Ein Serverkonsolen-Befehl, `ipl`, ändert Styles für alle und behält sie nach einem Neustart (ACE `command.ipl`).

## Interior-IDs

Interiors werden über eine String-ID aus dem Katalog angesprochen, etwa `executive.office.arcadius` oder `biker.clubhouse.1`. Liste sie aus dem Code auf:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Server-Exports

| Export | Liefert |
|---|---|
| `SetStyle(id, choices, opts?)` | `true` oder `false, reason, detail` |
| `GetStyle(id)` | wirksame Auswahlen oder `nil, reason` |
| `ResetStyle(id)` | `true` oder `false, reason` |
| `SetEnabled(id, state)` | `true` oder `false, reason, detail` |
| `IsEnabled(id)` | `boolean` oder `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true` oder `false, reason, detail` (ein `choices` mit `nil` löscht die Ansicht) |
| `ListInteriors(filter?)` | Liste von `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | Katalogeintrag plus aktueller Zustand oder `nil, reason` |

`choices` akzeptiert die Felder `style`, `tint`, `tints`, `variants`, `options` und `sign` (jedes andere Feld wird abgelehnt). `options` ist `{ name = boolean }` mit den Optionsnamen des Katalogeintrags des Interiors (für das Arcadius-Büro: `chairs`, `booze`, `cash_01` bis `cash_24`, `swag_art`...). `sign` ist reiner Text bei Interiors, die ein Schild haben. `opts.persist = false` hält eine Änderung aus dem gespeicherten Zustand heraus.

Bei einem Fehler gelieferte Gründe: `unknown_interior`, `invalid_choice`, `needs_build` (das Detail ist der benötigte Build), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Gut zu wissen:

- Jeder Aufruf wird validiert; ein ungültiger ändert nichts.
- Ein Aufruf, der gemacht wird, bevor die Resource bereit ist, wird in die Warteschlange gestellt und liefert `true, 'queued'` (die Warteschlange ist begrenzt).
- Das lokale Server-Event `disdev-ipl:ready` wird ausgelöst, wenn der Zustand bereit ist, nach jedem Start der Resource.
- Ein Aufruf, der nichts ändert, wird ignoriert; echte Änderungen werden höchstens alle 250 ms veröffentlicht.
- **Wenn ein Spieler einen deiner Aufrufe auslösen kann** (ein Button, ein Menü), begrenze ihn auf deiner Seite, zum Beispiel ein Aufruf pro Spieler alle paar Sekunden. Jede echte Änderung erreicht jeden Spieler.
- Ein Schildtext ist reiner Text: `~`, `<` und `>` (Formatierungscodes des Spiels) werden abgelehnt.

## Client-Exports

Lokal für den Spieler.

| Export | Rolle |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Lokale Vorschau, entfernt, wenn der Spieler das Interior verlässt (höchstens 32 gleichzeitig) |
| `GetActive(id)` | Wirksame Auswahlen auf diesem Client oder `nil, reason` |
| `IsReady(id)` | `true`, sobald das Interior geladen und gesetzt ist |
| `OnReady(id, cb)` | Ruft `cb(interiorHandle)` einmal auf, wenn das Interior geladen und gesetzt ist |
| `GetInteriorAt(coords)` | Katalog-ID des verwalteten Interiors an diesen Koordinaten oder `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Jede IPL des Spiels per Name, mit Build-Prüfung, wenn der Build bekannt ist |
| `ListInteriors(filter?)` / `GetInterior(id)` | Wie auf dem Server, Verfügbarkeit gegen das Spiel dieses Clients geprüft |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

Das lokale Client-Event `disdev-ipl:applied` (`id`, `choices`) wird beim Betreten und nach jeder echten Änderung ausgelöst, damit Scripts, die Objekte platzieren, sie nicht unnötig neu aufbauen.

## Wann nutzen und wann nicht

Nutze es, wenn du gestylte, synchronisierte Interiors brauchst, ohne die Ladelogik zu schreiben. Schreibe deine eigene, wenn du nur eine IPL auf einem Build brauchst und keine zusätzliche Abhängigkeit willst: Die Seiten 2 und 3 genügen. In beiden Fällen betreibe **einen** IPL-Loader (Seite 5).

## Häufige Fehler

- **DisDev IPL zusammen mit einem anderen IPL-Loader betreiben.** Es warnt, stoppt den anderen aber nicht.
- **`SetStyle` in einer Schleife aufrufen** oder aus einem vom Client ausgelösten Event ohne Begrenzung auf deiner Seite.
- **Props vor `OnReady` platzieren** (das Interior ist möglicherweise noch nicht geladen).
- **Annehmen, das Interior existiere in jedem Build.** Prüfe `available` / `reason` aus `ListInteriors` oder `GetInterior`.
- **IDs eines anderen Loaders fest eintragen.** Nutze die Katalog-IDs.

## Quellen

Quellcode von DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
