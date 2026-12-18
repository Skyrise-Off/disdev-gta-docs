---
title: "IPLs laden und entfernen"
parent: "Entwicklerleitfaden"
grand_parent: "Orte"
nav_order: 2
permalink: "/de/gta-v/places/guide/loading-ipls.html"
description: "Eine IPL wird per Name vom Client mit drei Natives geladen. Schwierig sind nicht die Aufrufe: Schwierig ist zu wissen, welche IPLs zusammengehören, welche…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPLs laden und entfernen

Eine IPL wird per Name vom Client mit drei Natives geladen. Schwierig sind nicht die Aufrufe: Schwierig ist zu wissen, welche IPLs zusammengehören, welche du entfernen musst und wie du verhinderst, dass mehrere Scripts sich gegenseitig rückgängig machen. Diese Seite behandelt die Natives, die Reihenfolge, die „Remove“-IPLs, die verhindern, dass alte Gebäude durchscheinen, und was die Scripts des Spiels selbst uns verraten.

## Die drei Natives

| Native | Signatur | Seite | Datei |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | Client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | Client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | Client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Die Seite (nur Client) stammt aus der Native-Tabelle der DisDev-IPL-Recherche, gegen die Native-Datenbank geprüft (Design-Notizen von DisDev IPL, §5; die Native-Datenbank). Die Seiten in `natives-gta` nennen nur die Namen und ein Beispiel, daher ist das Verhalten unten das, was laufende Loader tun.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

Der obige IPL-Name ist der „rich“-Style des Arcadius-Büros in `data/mpexecutive.json` von DisDev IPL.

Was die Natives **nicht** für dich erledigen:

- Die IPL-Liste steht nicht in den Docs: Namen bekommst du aus Daten-Dumps. DisDev IPL liefert in seinem Katalog 895 ansprechbare IPL-Namen mit (Design-Notizen von DisDev IPL, §7.6).
- Die IPL existiert nur, wenn das Spiel des Spielers den DLC hat. In einem älteren Build bewirkt die Anforderung nichts Sinnvolles, also schalte sie über den Build frei (Seite 1).
- Beide Loader, die wir gelesen haben, rufen beim Start des Clients `RequestIpl` für jede benötigte IPL auf und lassen das Spiel sie nach Entfernung streamen. Kommentar von DisDev IPL: „requested for every enabled interior at start and after each change (the game streams them by distance)“ (`client/apply.lua`).

## Reihenfolge und Abhängigkeiten

Die Natives nehmen jeweils einen Namen und garantieren keine Reihenfolge zwischen Interior-Platzierung und Fassade. Was der Code tut, den wir gelesen haben:

1. **Jede IPL des gewünschten Zustands in einem Durchgang anfordern** (eine Tabelle mit Namen) und dann das Spiel streamen lassen. Keiner der beiden Loader brauchte ein `Wait` zwischen den Aufrufen.
2. **Einen Zustand anfordern, dann das Interior ansprechen.** Entity Sets und Tints lassen sich nur bei einem Interior setzen, das existiert und bereit ist. Prüfe `IsInteriorReady(interior)`, bevor du sie anwendest (Seite 3).
3. **Erst entfernen, dann den Ersatz anfordern**, wenn sich zwei Zustände ausschließen (siehe unten), damit die alte Platzierung nie zusammen mit der neuen sichtbar ist.

> **Noch nicht verifiziert:** Keine unserer Quellen sagt, ob ein `RequestIpl`, auf das im selben Frame sofort ein Interior-Native folgt, fehlschlagen kann. Beide Loader vermeiden es, indem sie auf `IsInteriorReady` warten. Mach es genauso.

### Zustandslosigkeit: merke dir, was du geladen hast

`IsIplActive` ist günstig, und der übliche Helper ist:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Das ist der Helper des Loaders, den die meisten Server nutzen (`lib/common.lua`, Funktion `EnableIpl`). DisDev IPL führt eine eigene Tabelle dessen, was es angefordert hat, und ruft `RemoveIpl` nur für Namen auf, die es angefordert hat, plus die gleich beschriebenen expliziten „Remove“-Listen. Grund: Wenn zwei Resources sich die Welt teilen, zerstört „alles entfernen, was nach meinem aussieht“ das andere.

> **Noch nicht verifiziert:** Ob wiederholte `RequestIpl`-Aufrufe für eine bereits geladene IPL harmlos sind, ist nicht dokumentiert. Vermeide sie.

## Remove-IPLs: alte Gebäude, Duplikate und Löcher

Manche Karten-Updates ersetzen ein Gebäude. Der neue Zustand ist eine IPL, und der alte Zustand sind andere IPLs, die **entfernt** werden müssen, sonst entstehen sich überlappende Geometrie (Duplikate), Flackern oder das alte Interior, das durch das neue sichtbar ist.

Ein verifiziertes Beispiel aus dem DisDev-Katalog (`data/basegame.json`, Eintrag `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Bedeutung: Fordere die „Remove“-Platzierung an und nimm die beiden Baustellen-IPLs weg. Ein größeres Beispiel (`data/mp2025_02.json`, Eintrag `mansions.villa.vinewood`) fordert die neue Villa und ihre LODs an und entfernt die ursprüngliche Villa, die ursprünglichen Props, die ursprünglichen Geländer, Fensterläden und die ursprünglichen Straßen:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

Die Regeln, die DisDev IPL anwendet (`client/apply.lua`, `Apply.iplPlan` und `Apply.syncIpls`):

- Eine IPL, die ein aktiver Zustand will, wird nie von einem anderen entfernt (Gewolltes gewinnt);
- eine in `remove` aufgeführte IPL wird nur entfernt, solange ihr Interior aktiv ist, und wieder **angefordert**, wenn das Interior ausgeschaltet wird;
- IPLs der anderen exklusiven Zustände desselben Ortes werden entfernt, falls geladen (`exclusiveWith`), sodass ein Ort nie zwei Zustände gleichzeitig hat.

### Der „generic“-IPL-Tausch (LOD-Löcher)

Manche Villen haben eine „generic“-IPL, die entfernt werden muss, solange der Spieler nah ist, sonst brechen LODs. Ein Loader entfernt sie, wenn der Spieler innerhalb von 200 m ist, und fordert sie jenseits davon wieder an. Das ist eine handgeschriebene Regel (`client/specials.lua`, Tag `mansionGenericSwap`; der andere Loader hat dieselbe Regel in `lib/observers/mansionCullHandler.lua`, mit Abfrage alle 1000 ms). Sie wird nur in einem langsamen Tick geprüft, nicht in jedem Frame.

## Was die Scripts des Spiels selbst tun

Wir lesen dekompilierte Spiel-Scripts nur für Fakten (es wird kein Code kopiert). Verifizierte Fakten zum Laden:

- Die Spiel-Scripts, die Interiors betreiben (zum Beispiel `am_mp_biker_warehouse` für Biker-Labore), schalten **Entity Sets** im Interior um und fügen Raum-Timecycles hinzu; die Stufen der Cannabispflanze sind **kumulativ** (Stufe 1, dann 1 und 2, dann 1 bis 3) (Design-Notizen von DisDev IPL, §6.1, aus der FiveM-Dokumentation).
- Das Spiel zeichnet die Namen von Organisation und Club mit Scaleform-Movies auf Render Targets (Seite 4), in Scripts wie `am_mp_property_int` (Header von `client/signage.lua`).

> **Noch nicht verifiziert:** welche IPLs das Freemode-Script beim Sitzungsstart anfordert oder entfernt und in welcher Reihenfolge. Wir haben diese Liste nicht aus den dekompilierten Scripts extrahiert (die Dateien sind sehr groß; siehe Recherche-Notizen von DisDev IPL, §1 „Limite de cette session“). Verlass dich auf keine Behauptung dazu, bevor sie gelesen wurde.

## Häufige Fehler

- **Zwei Resources laden dieselben IPLs** (ein klassischer Loader plus dein eigener). Sie streiten: Eine entfernt, was die andere anfordert. Betreibe eine IPL-Resource (Seite 5).
- **Eine IPL entfernen, die du nicht angefordert hast**, was eine andere Resource oder die Fix-IPLs der Karte selbst kaputt macht.
- **Die Remove-Liste eines Ersatzes vergessen** und dann ein doppeltes Gebäude oder die ursprüngliche Fassade durch die neue sehen.
- **Eine IPL in einem Build anfordern, der sie nicht hat**, und dann ein „leeres“ Interior debuggen (Seite 5).
- **Einen exklusiven Zustand nicht zurückgeben**: Wer einen Büro-Style wechselt, indem er nur die neue IPL anfordert, lässt die alte geladen. Entferne zuerst die IPL des alten Styles.
- **Für jeden Spieler alles laden**, auch weit entfernte Szenen (North Yankton, die Insel Cayo Perico). DisDev IPL hält diese standardmäßig aus (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Quellen

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Design-Notizen von DisDev IPL
- Quellcode von DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, das Katalogformat von DisDev IPL
- `bob74_ipl` (MIT, nur gelesen): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- die FiveM-Dokumentation
