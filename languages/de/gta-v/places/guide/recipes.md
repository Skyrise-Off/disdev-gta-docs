---
title: "Rezepte"
parent: "Entwicklerleitfaden"
grand_parent: "Orte"
nav_order: 4
permalink: "/de/gta-v/places/guide/recipes.html"
description: "Fünf kurze, erprobte Rezepte: eine Immobilie mit einem Style laden, den Style vom Server aus für alle umschalten, „Spieler ist drinnen“ ohne Schleife pro…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Rezepte

Fünf kurze, erprobte Rezepte: eine Immobilie mit einem Style laden, den Style vom Server aus für alle umschalten, „Spieler ist drinnen“ ohne Schleife pro Frame erkennen, sicher hineinteleportieren und den Namen einer Organisation oder eines Clubs auf sein Schild zeichnen. Die Snippets sind gekürzte Versionen dessen, was DisDev IPL tut; sie setzen den Helper `setActive` von Seite 3 voraus.

## 1. Eine Immobilie mit einem Style laden (Client)

Beispiel: das CEO-Büro im Arcadius. Jeder Style ist eine IPL (Namen aus `data/mpexecutive.json` von DisDev IPL).

```lua
local OFFICE = {
    coords = vec3(-141.1987, -620.913, 168.8205),   -- a point inside the office
    styles = {
        warm = 'ex_dt1_02_office_01a', classical = 'ex_dt1_02_office_01b', vintage = 'ex_dt1_02_office_01c',
        contrast = 'ex_dt1_02_office_02a', rich = 'ex_dt1_02_office_02b', cool = 'ex_dt1_02_office_02c',
        ice = 'ex_dt1_02_office_03a', conservative = 'ex_dt1_02_office_03b', polished = 'ex_dt1_02_office_03c',
    },
}

local function loadOffice(style)
    for name, ipl in pairs(OFFICE.styles) do
        if name ~= style and IsIplActive(ipl) then RemoveIpl(ipl) end   -- one style at a time
    end
    local wanted = OFFICE.styles[style]
    if wanted and not IsIplActive(wanted) then RequestIpl(wanted) end
end

-- later, when the player is near (see recipe 3), with the interior ready:
local function decorate(interior, withCash)
    setActive(interior, 'office_chairs', true)
    setActive(interior, 'cash_set_01', withCash)
    RefreshInterior(interior)
end
```

Zuerst den Build prüfen: Dieses Büro braucht Build 1604 oder höher (`minBuild` im Katalog).

## 2. Den Style zur Laufzeit für alle umschalten

Der **Server** soll entscheiden (ein Admin-Befehl, ein Kauf, ein Job-Event), und **jeder** Client, auch spät beitretende, soll es anzeigen.

### State Bag oder Event?

| | State Bag (`GlobalState`) | Netzwerk-Event |
|---|---|---|
| Spät Beitretende | Lesen den aktuellen Wert (DisDev IPL liest ihn einmal beim Start des Clients) | Verpassen es, wenn du beim Beitritt nicht erneut sendest |
| Mehrere Änderungen in einem Tick | Du wählst, wann geschrieben wird (DisDev IPL bündelt Schreibvorgänge, siehe unten) | Je ein Event |
| `sv_stateBagStrictMode true` | Nur der Server schreibt: Genau das willst du | Nicht betroffen |

Für einen **gemeinsamen, persistenten Weltzustand** passt ein State Bag besser. Nutze ein Event für einmalige Effekte. Quellen: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (Global State ist „server-set, client-read“; mit `sv_stateBagStrictMode` kann nur der Server ein State Bag ändern).

### Server

```lua
-- server: the only writer. Validate everything, a client never sends this value.
local STYLES = { warm = true, classical = true, vintage = true, contrast = true, rich = true,
                 cool = true, ice = true, conservative = true, polished = true }

local function setOfficeStyle(style, cash)
    if not STYLES[style] then return false, 'invalid_style' end
    GlobalState['myres:office'] = { style = style, cash = cash == true }   -- replicated to all clients
    return true
end
```

### Client

```lua
-- apply the value when it changes AND once at start (read the current value; do not wait for a change)
local function apply(value)
    if type(value) ~= 'table' then return end
    -- validate: the server is trusted, but a client script must never break on a bad value
    loadOffice(value.style)
    state.wantedCash = value.cash
    state.dirty = true            -- the watcher (recipe 3) re-applies when the player is near
end

AddStateBagChangeHandler('myres:office', 'global', function(_, _, value) apply(value) end)
CreateThread(function() apply(GlobalState['myres:office']) end)
```

Details, die man von DisDev IPL übernehmen sollte:

- **Der Handler erhält den neuen `value` als Argument.** „The old value is still stored in the state bag at the time this callback executes“ ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): Lies `GlobalState[...]` nicht innerhalb des Handlers.
- **Lies den aktuellen Wert einmal beim Start** (`GlobalState['...']`) und folge dann den Änderungen (`client/main.lua`).
- **Änderungen bündeln.** DisDev IPL schreibt das Bag höchstens alle 250 ms, und der Client fordert pro Tick eine Synchronisierung an, egal wie viel sich geändert hat (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Auf beiden Seiten validieren.** Der Client prüft jede ID und Auswahl gegen seinen eigenen Katalog, damit ein gefälschtes oder nicht passendes Bag ihn nicht kaputt machen kann (`client/apply.lua`, `validLayers`).
- **Auf dem Server persistieren**, wenn die Auswahl einen Neustart überleben soll: DisDev IPL nutzt den Key-Value-Store der Resource, einen Schlüssel pro geändertem Interior (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Ansicht pro Spieler** (ein Besucher sieht das Dekor des Besitzers): Schreibe `Player(src).state:set('myres:view', value, true)` vom Server aus und höre mit dem Bag-Filter `('player:%d'):format(GetPlayerServerId(PlayerId()))` zu (`client/main.lua`).
- **Vertraue keiner Client-Anfrage, den Style zu ändern.** Wenn ein Spieler sie auslösen kann (ein Menü), validiere, begrenze die Rate und prüfe den Besitz auf dem Server, bevor du das Bag schreibst.

## 3. „Der Spieler ist drinnen“ günstig erkennen

Du brauchst keine `Wait(0)`-Schleife, und eine schnelle Schleife brauchst du selten überhaupt.

**Option A: Abfrage in einem langsamen Tick**, mit Vergleich des Handles, das dich interessiert:

```lua
-- 500 ms is enough to know "inside / outside"; what you do at 60 fps is a separate decision
CreateThread(function()
    local last = 0
    while true do
        local current = GetInteriorFromEntity(PlayerPedId())   -- 0 outside
        if current ~= last then
            last = current
            TriggerEvent('myres:interiorChanged', current)
        end
        Wait(500)
    end
end)
```

Das ist das Muster des Loaders, den die meisten Server betreiben (`lib/observers/interiorIdObserver.lua`, 500 ms), und von `Apply.whileInside` in DisDev IPL (alle 500 ms prüfen, pro Frame nur zeichnen, solange man drinnen ist).

**Option B: zuerst nach Entfernung filtern** (am besten bei vielen Interiors). DisDev IPL legt jedes Interior in ein 256-m-Raster, schläft 1500 ms, wenn in den 9 Zellen um den Spieler kein Interior liegt, und wacht auf 250 ms nur auf, solange ein Interior in der Nähe des Spielers noch lädt (`client/watcher.lua`). In Ruhe kostet es alle 1,5 s einen Positions-Lesevorgang und neun Zellen-Nachschläge.

**Wenn du drinnen Arbeit pro Frame brauchst** (Zeichnen, Culling), führe sie nur aus, solange man drinnen ist, und lass den Thread draußen schlafen:

```lua
local function whileInside(interior, state, frame)
    local inside, nextCheck = false, 0
    while not state.stop do
        local now = GetGameTimer()
        if now >= nextCheck then
            inside = GetInteriorFromEntity(PlayerPedId()) == interior
            nextCheck = now + 500
        end
        if inside then frame(); Wait(0) else Wait(500) end
    end
end
```

Erzeuge diesen Thread, wenn der Spieler in die Nähe kommt, und setze `state.stop = true`, wenn er geht.

## 4. Sicher in ein Interior teleportieren

Wer in ein noch nicht gestreamtes Interior teleportiert, lässt den Spieler durch den Boden oder in eine Leere fallen. Was der Debug-Teleport von DisDev IPL tut (`client/debug.lua`, `Debug.teleport`):

```lua
local function teleportIn(p)               -- p = vector4 (x, y, z, heading)
    local ped = PlayerPedId()
    DoScreenFadeOut(250)
    local t = GetGameTimer() + 1000
    while not IsScreenFadedOut() and GetGameTimer() < t do Wait(0) end   -- bounded wait

    RequestCollisionAtCoord(p.x, p.y, p.z)
    SetEntityCoordsNoOffset(ped, p.x, p.y, p.z, false, false, false)
    SetEntityHeading(ped, p.w)

    t = GetGameTimer() + 5000
    while not HasCollisionLoadedAroundEntity(ped) and GetGameTimer() < t do
        RequestCollisionAtCoord(p.x, p.y, p.z)    -- ask again while waiting
        Wait(50)
    end
    DoScreenFadeIn(250)
end
```

Natives: `RequestCollisionAtCoord` (`STREAMING/RequestCollisionAtCoord.md`), `SetEntityCoordsNoOffset` (`ENTITY/SetEntityCoordsNoOffset.md`), `HasCollisionLoadedAroundEntity` (`ENTITY/HasCollisionLoadedAroundEntity.md`), `DoScreenFadeOut` / `DoScreenFadeIn` / `IsScreenFadedOut` (`CAM/`).

Regeln, die es robust machen:

- **Fordere die IPL vor dem Teleport an**, damit das Interior eine Chance hat zu streamen (Rezept 1).
- **Jedes Warten hat ein Timeout** (1 s für das Ausblenden, 5 s für die Kollision). Ein Teleport, der ewig wartet, lässt den Spieler hängen.
- **Fordere die Kollision weiter an**, solange du wartest (der Aufruf `RequestCollisionAtCoord` innerhalb der Schleife).
- Aus- und einblenden: Das verdeckt das Aufpoppen und das „Setzen“ des Interiors.
- Bei einem Interior mit Entity Sets wende sie **nach** der Ankunft an, sobald `IsInteriorReady(interior)` wahr ist (Seite 3), nicht vorher.

> **Noch nicht verifiziert:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) sind in der Recherche von DisDev IPL als nützlich aufgeführt, um ein Interior im Speicher zu halten, bevor Sets angewendet werden, während der Spieler weit weg ist (Recherche-Notizen von DisDev IPL, §5), aber weder die Docs noch unser Code zeigen das genaue Verhalten. In DisDev IPL derzeit nicht genutzt.

## 5. Namen von Organisation und Club auf Schildern (Render Targets, Scaleform)

Die CEO-Büros zeigen den Namen der Organisation auf einem Wandbildschirm; die Biker-Clubhäuser zeigen den Clubnamen auf einer Tafel. Die Namen sind **keine** Entity Sets: Das Spiel zeichnet einen Scaleform-Movie auf ein **benanntes Render Target**, das mit einem Prop-Modell verknüpft ist. DisDev IPL macht es so wie die Spiel-Scripts (`client/signage.lua`, Header: „am_mp_property_int“).

Gegen das Spiel geprüfte Definitionen (`shared/catalogue.lua`):

| Schild | Render Target | Modell | Scaleform-Movie | Methode und Parameter |
|---|---|---|---|---|
| CEO-Büro | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; großes Render Target; Zeichenrechteck `{0.196, 0.245, 0.46, 0.66}`, Gfx-Align `73, 73` |
| Biker-Clubhaus | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; großes Render Target; Zeichenrechteck `{0.0975, 0.105, 0.235, 0.35}` |

Das Argument `style` des Büroschilds ist eine Ganzzahl pro Büro-Style: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

Die Abfolge, einmal, wenn der Spieler sich einem Interior mit Schildtext nähert:

```lua
RegisterNamedRendertarget('prop_ex_office_text', false)           -- only if not already registered
LinkNamedRendertarget(GetHashKey('ex_prop_ex_office_text'))       -- only if not already linked
local renderId = GetNamedRendertargetRenderId('prop_ex_office_text')

local movie = RequestScaleformMovie('ORGANISATION_NAME')
while not HasScaleformMovieLoaded(movie) do Wait(50) end          -- add a timeout in real code

BeginScaleformMovieMethod(movie, 'SET_ORGANISATION_NAME')
ScaleformMovieMethodAddParamLiteralString('My Company')           -- the text
ScaleformMovieMethodAddParamInt(8)                                -- style: polished
ScaleformMovieMethodAddParamInt(0)
ScaleformMovieMethodAddParamInt(0)
EndScaleformMovieMethod()
SetScaleformMovieToUseLargeRt(movie, true)
```

Und **in jedem Frame, nur solange der Spieler drinnen ist** (nutze `whileInside` aus Rezept 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Beim Verlassen: `SetScaleformMovieAsNoLongerNeeded(movie)` und `ReleaseNamedRendertarget('prop_ex_office_text')`, falls du es registriert hast.

Was DisDev IPL auf die harte Tour gelernt hat:

- **Ein Render-Target-Name existiert im ganzen Spiel nur einmal.** Zwei Büros teilen sich `prop_ex_office_text`. Reserviere es mit einem **Nutzungszähler**, gib es erst frei, wenn der letzte Nutzer aufhört, und tu das **sofort** beim Stoppen, nie aus einem Thread, der später aufwacht: Sonst zeichnet das nächste Schild (Teleport von einem Büro in ein anderes) auf ein Target, das gerade freigegeben wurde (`client/signage.lua`, `Signage.claim` / `unclaim`; auch in den Lektionen des Studios vom 13.12.2026 festgehalten).
- **Prüfe vor dem Registrieren**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; gib nur frei, was du registriert hast (`owned`).
- **Lade den Movie einmal, zeichne pro Frame nur drinnen.** DisDev IPL lädt, wenn der Spieler im Radius des Interiors ist, und zeichnet nur, wenn `GetInteriorFromEntity` sagt, dass er drinnen ist (alle 500 ms geprüft). Es läuft nichts, wenn kein Schildtext gesetzt ist.
- **Versieh das Laden des Scaleform mit einem Timeout** (5 s) und logge einmal, wenn es fehlschlägt.
- **Der Schildtext ist reiner Text.** DisDev IPL weist `~`, `<` und `>` (Formatierungscodes des Spiels) zurück, damit ein vom Spieler gewählter Name keine Formatierung einschleusen kann (README).
- **Die Version des Bürosschilds eines anderen Loaders** läuft mit `Wait(0)` in einer Schleife, solange der Spieler am Ort ist (Recherche-Notizen von DisDev IPL, §2.6 Punkt 6). Vermeide das.

Genutzte Natives, alle in natives: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Noch nicht verifiziert:** Die Bedeutung der letzten zwei Ganzzahl-Parameter von `SET_ORGANISATION_NAME` und des letzten Parameters von `DrawScaleformMovie` ist in unseren Quellen nicht dokumentiert (DisDev IPL übergibt `0, 0` und `0`, wie das Spiel). Die Namen der Nachtclubs sind Entity Sets, kein Schild (Recherche-Notizen von DisDev IPL, §8).

## Häufige Fehler

- **Das State Bag vom Client schreiben** oder aus einem Net-Event, ohne zu prüfen, wer gefragt hat.
- **`GlobalState[key]` im Change-Handler lesen** (es enthält noch den alten Wert).
- **Das erste Lesen vergessen**: Ein Client, der startet, nachdem der Wert gesetzt wurde, zeigt den Standard-Style.
- **Ein dauerhafter `Wait(0)`-Thread, „um zu wissen, ob der Spieler drinnen ist“.** Frage alle 500 ms ab und führe Arbeit pro Frame nur drinnen aus.
- **Erst teleportieren, danach die Kollision anfordern**, oder auf die Kollision ohne Timeout warten.
- **Ein Render Target zweimal registrieren** oder eines freigeben, das ein anderes Schild noch nutzt.
- **`SetTextRenderId` nicht an das Standard-Target zurückgeben**: Jeder andere Zeichenaufruf landet dann auf dem Schild.
- **Einen Scaleform-Movie in jedem Frame laden** statt einmal.

## Quellen

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), Natives `kvp`
- Natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (oben genannte Dateien)
- Quellcode von DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, nur gelesen): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
