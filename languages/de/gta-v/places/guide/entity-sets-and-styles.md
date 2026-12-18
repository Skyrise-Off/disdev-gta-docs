---
title: "Entity Sets, Farbtöne und Stile"
parent: "Entwicklerleitfaden"
grand_parent: "Orte"
nav_order: 3
permalink: "/de/gta-v/places/guide/entity-sets-and-styles.html"
description: "Sobald ein Interior existiert, besteht sein Aussehen größtenteils aus einer Liste von Entity Sets, die du ein- und ausschaltest, plus einem Tint für manche…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity Sets, Farbtöne und Stile

Sobald ein Interior existiert, besteht sein Aussehen größtenteils aus einer Liste von **Entity Sets**, die du ein- und ausschaltest, plus einem **Tint** für manche davon. Diese Seite behandelt, wie du das Interior-Handle findest, Sets umschaltest, sie färbst, wann `RefreshInterior` nötig ist und das Muster nummerierter Sets (`cash_set_01` bis `cash_set_24`).

## Das Interior-Handle finden

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Signatur | Hinweise | Datei |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | „Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0.“ Nutze einen Punkt **im** Interior. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Dasselbe, aber du übergibst den Namen des Interior-Typs. Die Doku merkt an, dass `GetInteriorAtCoords` dasselbe Ergebnis ohne den Typ liefert. Nutze es nur, um an einem gemeinsam genutzten Ort einen bestimmten Archetyp gezielt anzusprechen. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0`, wenn die Entity draußen ist. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Schutz vor veralteten Handles. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Das Interior ist weit genug geladen, um geändert zu werden. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Position und Archetyp-Namens-Hash; nutze es, um zu prüfen, welches Interior du bekommen hast (Seite 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Hinweise aus laufendem Code:

- In Lua liefert das letzte Native zwei Werte: `local _, hash = GetInteriorLocationAndNamehash(interior)` (`client/apply.lua` von DisDev IPL).
- `GetInteriorAtCoords` kann `0` liefern, während das Interior noch streamt. Der Watcher von DisDev IPL versucht es einfach alle 250 ms erneut, solange der Spieler nah ist, höchstens 20 s, und kehrt dann zu seinem Leerlauf-Tick zurück (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Wähle eine Koordinate **in der Mitte eines Raums**, nicht an einer Wand oder an der Tür. Der DisDev-Katalog nutzt für jeden Eintrag „einen Punkt im Interior“ (Recherche-Notizen von DisDev IPL, §7).

> **Noch nicht verifiziert:** Die obigen Native-Seiten sagen nichts über die Semantik des Strings `interiorType`. Der Doku-Kommentar nennt Beispiele (`"V_Michael"`, `"V_Franklins"`...), aber der Code von DisDev IPL meidet das Native und nutzt `GetInteriorAtCoords` plus eine Archetyp-Prüfung.

## Entity Sets umschalten

| Native | Signatur | Datei |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Alle clientseitig. Set-Namen sind einfache Strings, die zu einem Interior gehören (`walls_01`, `furnishings_02`, `cash_set_03`). Namen werden nicht zwischen Interiors geteilt; derselbe Name kann in mehreren existieren.

```lua
local function setActive(interior, set, on)
    local active = IsInteriorEntitySetActive(interior, set)
    if on and not active then
        ActivateInteriorEntitySet(interior, set)
    elseif not on and active then
        DeactivateInteriorEntitySet(interior, set)
    end
end

setActive(interior, 'walls_02', true)
setActive(interior, 'walls_01', false)
RefreshInterior(interior)         -- once, after the batch
```

Warum zuerst `IsInteriorEntitySetActive` prüfen: Es macht deinen Code **idempotent**. Denselben Zustand zweimal anzuwenden kostet dann keine Änderung und lässt dich vor allem entscheiden, ob überhaupt ein Refresh nötig ist.

### Styles sind meist „exklusive Gruppen“

Ein „Style“ eines Interiors (Backstein- oder glatte Wände, drei Einrichtungs-Packs) ist praktisch eine Gruppe von Entity Sets, von denen **eines** an sein muss. Schalte immer die anderen aus:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Die „Aus“-Hälfte zu überspringen ist die häufigste Ursache dafür, dass zwei Wand-Styles übereinander gezeichnet werden.

## Farbtöne

Manche Entity Sets akzeptieren einen Farbindex.

| Native | Signatur | Datei |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Die Doku-Datei ist nach dem älteren Native-Namen benannt (`_SET_INTERIOR_ENTITY_SET_COLOR`, Alias `_SET_INTERIOR_PROP_COLOR`). Dasselbe Native erscheint in der Native-Datenbank unter dem Namen `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (die Native-Datenbank); die DisDev-IPL-Recherche verzeichnet es unter diesem Namen als in FiveM-Build 877 eingeführt und merkt an, dass die Native-Dokumentation von citizenfx weiterhin den Namen mit `_COLOR` führt (Recherche-Notizen von DisDev IPL, §5). **In Lua rufen beide Loader, die wir gelesen haben, `SetInteriorEntitySetColor` auf**, und es funktioniert. Wenn dein Linter oder Editor nur `SetInteriorEntitySetTintIndex` kennt, ist die Signatur dieselbe.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Was du dir merken solltest:

- Der Farbindex ist ein **interiorspezifischer Paletten-Index**, kein RGB-Wert. Der gültige Bereich hängt vom Interior ab: DisDev IPL speichert pro Eintrag ein `max` (3 für die Vinewood-Villa in `data/mp2025_02.json`, 9 für die Wände des Biker-Clubhauses).
- **Erst das Set aktivieren, dann färben.** Beide Loader, die wir gelesen haben, tun es in dieser Reihenfolge. Ob das Färben eines inaktiven Sets haften bleibt, ist nicht dokumentiert (**noch nicht verifiziert**; die Recherche von DisDev IPL vermerkt für die Villa-Styles „im Spiel zu prüfen“).
- **Es gibt kein Native, das den Tint zurückliest.** Behalte den gesetzten Wert in deiner eigenen Tabelle (Recherche-Notizen von DisDev IPL, §5).
- Den falschen Typ zu übergeben bleibt stumm: Ein Loader hat einen Boolean dort übergeben, wo der Set-Name hingehört, und der Tint wurde nie angewendet (Recherche-Notizen von DisDev IPL, §2.6 Punkt 2).

## Wann ist `RefreshInterior` nötig?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) hat keine Beschreibung. Was der Code, den wir gelesen haben, durchgängig tut:

- Nach **einem Stapel** von Aktivierungen, Deaktivierungen und Farbänderungen ruft er es **einmal** für das Interior auf.
- Auch nach `SetInteriorRoomTimecycle` ruft er es auf ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) zeigt es in seinem Beispiel).
- Er ruft es nicht auf, wenn sich nichts geändert hat. DisDev IPL vergleicht den Zielzustand mit dem aktiven und ruft `RefreshInterior` nur auf, wenn sich etwas geändert hat (`client/apply.lua`, `Apply.interior`).
- Er ruft es nicht in jedem Frame oder in einer Schleife einzelner Änderungen auf.

> **Noch nicht verifiziert:** der genaue Mechanismus (was der Refresh neu aufbaut) und seine Kosten. Eine Recherche-Notiz von DisDev vermerkt die visuellen Kosten von `RefreshInterior` als ungemessen: Ein großes Set zu entfernen und wiederherzustellen könnte das Interior flackern lassen (die FiveM-Dokumentation, „im Spiel zu prüfen“). Wenn du ein Dekor animierst, spawne lieber kleine bewegliche Objekte, statt ein großes Entity Set umzuschalten.

## Nummerierte Sets: das Muster `cash_set_01` bis `cash_set_24`

Mehrere Interiors bieten eine Familie von Sets, die sich nur durch eine Zahl unterscheiden. Die CEO-Büros haben `cash_set_01` bis `cash_set_24`; die „Swag“-Props gibt es in drei Füllstufen (`swag_art`, `swag_art2`, `swag_art3`). Erzeuge die Namen, tippe sie nie von Hand:

```lua
local function cashSet(n) return ('cash_set_%02d'):format(n) end   -- cash_set_01 .. cash_set_24

--- Show "level" cash piles; everything above is hidden.
local function setCashLevel(interior, level)
    for n = 1, 24 do
        setActive(interior, cashSet(n), n <= level)
    end
    RefreshInterior(interior)
end
```

Ob die Cash-Sets **kumulativ** sind (Set 03 enthält Set 01 und 02) oder jeweils ein separater Haufen, ist in unseren Quellen **nicht bestätigt** (DisDev IPL modelliert jedes als unabhängige Option und sagt, dass die Logik pro Stufe die Spiel-Scripts zur Bestätigung braucht: **noch nicht verifiziert**). Der obige Code behandelt `n <= level` als „Haufen bis zur Stufe anzeigen“, was eine Anzeigeentscheidung ist, keine Aussage über das Spiel.

Wo kumulatives Verhalten **verifiziert** ist:

- Stashes im Biker-Clubhaus: drei Stufen, kumulativ: Stufe 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, Variante `stash_meth`; die FiveM-Dokumentation, §3).
- Wachstumsstufen der Cannabis-Farm: Stufe 1, dann 1 und 2, dann 1 bis 3 (Recherche-Notizen von DisDev IPL, §6.1).
- Kokain-Labor: Das Spiel schaltet für das aufgerüstete Labor `table_equipment` **und** `table_equipment_upgrade` zusammen ein; ein anderer Loader ersetzt das eine durch das andere (Recherche-Notizen von DisDev IPL, §6.1).

## Raum-Timecycles (optional)

Um das Licht eines Raums zu färben (DisDev IPL tut das bei manchen Laboren):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Alle drei stehen in den Natives. Prüfe die Namen von Timecycle-Modifiern in den Spieldaten, bevor du sie nutzt (die Spieldaten).

## Häufige Fehler

- **Eine Koordinate auf der Straße** neben dem Interior nutzen: `GetInteriorAtCoords` liefert `0`.
- **Sets anwenden, bevor `IsInteriorReady` wahr ist.** Beide Loader, die wir gelesen haben, warten zuerst auf ein gültiges, bereites Handle; die Wirkung eines zu frühen Aufrufs ist nicht dokumentiert (**noch nicht verifiziert**), verlass dich also nicht darauf.
- **Die anderen Mitglieder einer exklusiven Gruppe nicht ausschalten**, wodurch zwei Styles gleichzeitig entstehen.
- **24 Set-Namen von Hand tippen** und einen falsch schreiben. Erzeuge sie.
- **Ein `RefreshInterior` pro Set**: erst bündeln, dann einmal refreshen.
- **Jedes Mal alles neu anwenden**, wenn sich der Spieler bewegt. Wende die **Differenz** an, und nur wenn sich etwas geändert hat.
- **Sets auf ein Interior anwenden, das dir nicht gehört** (ein eigenes MLO am selben Ort): Prüfe zuerst den Archetyp (Seite 5).
- **Erwarten, dass der Zustand bestehen bleibt.** Entity Sets sind Laufzeitzustand auf dem Client. DisDev IPL vergisst, was es angewendet hat, wenn der Spieler geht, „the game may unload it“, und wendet es bei der Rückkehr erneut an (`client/apply.lua`, `Apply.forget`). Mach es genauso (Seite 6).

## Quellen

- Natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- Natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- die Native-Datenbank
- Quellcode von DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Design-Notizen von DisDev IPL, `bob74_ipl` (MIT, nur gelesen): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
