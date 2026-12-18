---
title: "Recepten"
parent: "Ontwikkelaarsgids"
grand_parent: "Locaties"
nav_order: 4
permalink: "/nl/gta-v/places/guide/recipes.html"
description: "Vijf korte recepten met geteste patronen: een pand met een stijl laden, de stijl vanaf de server voor iedereen wisselen, detecteren dat \"de speler binnen…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Recepten

Vijf korte recepten met geteste patronen: een pand met een stijl laden, de stijl vanaf de server voor iedereen wisselen, detecteren dat "de speler binnen is" zonder lus per frame, veilig naar binnen teleporteren en de naam van een organisatie of club op een bord tekenen. De fragmenten zijn ingekorte versies van wat DisDev IPL doet; ze gaan uit van de helper `setActive` van pagina 3.

## 1. Een pand met een stijl laden (client)

Voorbeeld: het CEO-kantoor in het Arcadius. Elke stijl is één IPL (namen uit `data/mpexecutive.json` van DisDev IPL).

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

Controleer eerst de build: dit kantoor vraagt build 1604 of hoger (`minBuild` in de catalogus).

## 2. De stijl tijdens runtime wisselen, voor iedereen

Je wilt dat de **server** beslist (een admincommando, een aankoop, een jobevent) en dat **elke** client, ook late joiners, het toont.

### State bag of event?

| | State bag (`GlobalState`) | Netwerkevent |
|---|---|---|
| Laatkomers | Lezen de huidige waarde (DisDev IPL leest hem één keer bij het starten van de client) | Missen het, tenzij je het bij het joinen opnieuw stuurt |
| Meerdere wijzigingen in één tik | Jij kiest wanneer je schrijft (DisDev IPL bundelt schrijfacties, zie hieronder) | Eén event per wijziging |
| `sv_stateBagStrictMode true` | Alleen de server schrijft: dat is wat je wilt | Niet van invloed |

Voor een **gedeelde, persistente wereldtoestand** past een state bag beter. Gebruik een event voor eenmalige effecten. Bronnen: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (global state is "server-set, client-read"; met `sv_stateBagStrictMode` kan alleen de server een state bag wijzigen).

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

Details die het waard zijn over te nemen van DisDev IPL:

- **De handler krijgt de nieuwe `value` als argument.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): lees `GlobalState[...]` dus niet binnen de handler.
- **Lees de huidige waarde één keer bij het starten** (`GlobalState['...']`) en volg daarna de wijzigingen (`client/main.lua`).
- **Bundel wijzigingen.** DisDev IPL schrijft de bag hooguit om de 250 ms en de client vraagt per tik één sync aan, hoeveel er ook is veranderd (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Valideer aan beide kanten.** De client controleert elk id en elke keuze tegen zijn eigen catalogus, zodat een vervalste of niet-passende bag hem niet kan breken (`client/apply.lua`, `validLayers`).
- **Bewaar op de server** als de keuze een herstart moet overleven: DisDev IPL gebruikt de key-valuestore van de resource, één key per gewijzigd interieur (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Weergave per speler** (een bezoeker ziet het decor van de eigenaar): schrijf `Player(src).state:set('myres:view', value, true)` vanaf de server en luister met het bagfilter `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Vertrouw een clientverzoek om de stijl te wijzigen niet.** Als een speler het kan activeren (een menu), valideer, beperk de frequentie en controleer het eigendom op de server voordat je de bag schrijft.

## 3. Goedkoop detecteren dat "de speler binnen is"

Je hebt geen `Wait(0)`-lus nodig en zelden een snelle lus.

**Optie A: poll op een trage tik** en vergelijk de handle waar je om geeft:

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

Dit is het patroon van de loader die de meeste servers draaien (`lib/observers/interiorIdObserver.lua`, 500 ms) en van `Apply.whileInside` van DisDev IPL (om de 500 ms controleren, alleen per frame tekenen terwijl je binnen bent).

**Optie B: eerst op afstand filteren** (het beste als je veel interieurs hebt). DisDev IPL zet elk interieur in een raster van 256 m, slaapt 1500 ms als er geen interieur binnen de 9 cellen rond de speler ligt en wordt alleen naar 250 ms wakker zolang een interieur bij de speler nog laadt (`client/watcher.lua`). In rust kost het één positielezing en negen celopzoekingen per 1,5 s.

**Als je binnen werk per frame nodig hebt** (tekenen, culling), laat het dan alleen draaien terwijl je binnen bent en laat de thread buiten slapen:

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

Maak die thread aan als de speler in de buurt komt en zet `state.stop = true` als hij weggaat.

## 4. Veilig naar binnen teleporteren

Teleporteren naar een interieur dat nog niet is gestreamd laat de speler door de vloer of in een leegte vallen. Wat de debug-teleport van DisDev IPL doet (`client/debug.lua`, `Debug.teleport`):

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

Regels die het robuust maken:

- **Vraag de IPL aan vóór de teleport**, zodat het interieur kans krijgt te streamen (recept 1).
- **Elke wacht heeft een timeout** (1 s voor de fade, 5 s voor collision). Een teleport die eindeloos wacht, laat de speler hangen.
- **Blijf collision aanvragen** terwijl je wacht (de aanroep van `RequestCollisionAtCoord` in de lus).
- Fade uit en in: dat verbergt het opduiken van objecten en het "tot rust komen" van het interieur.
- Pas bij een interieur met entity sets die **na** aankomst toe, zodra `IsInteriorReady(interior)` (pagina 3), niet ervoor.

> **Nog niet geverifieerd:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) staan in het onderzoek van DisDev IPL als nuttig om een interieur in het geheugen te houden voordat je sets toepast terwijl de speler ver weg is (onderzoeksnotities van DisDev IPL, §5), maar noch de documentatie noch onze code toont het exacte gedrag. Wordt in DisDev IPL nu niet gebruikt.

## 5. Namen van organisaties en clubs op borden (render targets, scaleform)

De CEO-kantoren tonen de naam van de organisatie op een wandscherm; de biker-clubhouses tonen de clubnaam op een schoolbord. De namen zijn **geen** entity sets: de game tekent een scaleform-film op een **benoemd render target** dat aan een propmodel is gekoppeld. DisDev IPL doet het zoals de gamescripts (`client/signage.lua`, kop: "am_mp_property_int").

Definities, gecontroleerd tegen de game (`shared/catalogue.lua`):

| Bord | Render target | Model | Scaleform-film | Methode en parameters |
|---|---|---|---|---|
| CEO-kantoor | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; groot render target; tekenrechthoek `{0.196, 0.245, 0.46, 0.66}`, gfx-uitlijning `73, 73` |
| Biker-clubhouse | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; groot render target; tekenrechthoek `{0.0975, 0.105, 0.235, 0.35}` |

Het argument `style` van het kantoorbord is een geheel getal per kantoorstijl: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

De volgorde, één keer, als de speler in de buurt komt van een interieur met een bordtekst:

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

En **elk frame, alleen terwijl de speler binnen is** (gebruik `whileInside` uit recept 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Bij het verlaten: `SetScaleformMovieAsNoLongerNeeded(movie)` en `ReleaseNamedRendertarget('prop_ex_office_text')` als je het hebt geregistreerd.

Wat DisDev IPL op de harde manier leerde:

- **Een render targetnaam bestaat maar één keer in de hele game.** Twee kantoren delen `prop_ex_office_text`. Reserveer hem met een **gebruikersteller**, geef hem pas vrij als de laatste gebruiker stopt en doe dat **direct** bij het stoppen, nooit vanuit een thread die later wakker wordt: anders tekent het volgende bord (teleport van het ene kantoor naar het andere) op een target dat net is vrijgegeven (`client/signage.lua`, `Signage.claim` / `unclaim`; ook vastgelegd in de lessen van de studio, 13/12/2026).
- **Controleer vóór het registreren**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; geef alleen vrij wat je zelf hebt geregistreerd (`owned`).
- **Laad de film één keer, teken alleen binnen per frame.** DisDev IPL laadt als de speler binnen de straal van het interieur is en tekent alleen als `GetInteriorFromEntity` zegt dat hij binnen is (om de 500 ms gecontroleerd). Er draait niets als er geen bordtekst is ingesteld.
- **Geef het laden van de scaleform een timeout** (5 s) en log één keer als het mislukt.
- **Bordtekst is platte tekst.** DisDev IPL weigert `~`, `<` en `>` (opmaakcodes van de game), zodat een door de speler gekozen naam geen opmaak kan injecteren (README).
- **De versie van een andere loader** van het kantoorbord loopt met `Wait(0)` zolang de speler op de plek is (onderzoeksnotities van DisDev IPL, §2.6 punt 6). Vermijd dat.

Gebruikte natives, allemaal in natives: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Nog niet geverifieerd:** de betekenis van de laatste twee gehele parameters van `SET_ORGANISATION_NAME` en van de laatste parameter van `DrawScaleformMovie` is in onze bronnen niet gedocumenteerd (DisDev IPL geeft `0, 0` en `0` mee, zoals de game). De namen van de nachtclubs zijn entity sets, geen bord (onderzoeksnotities van DisDev IPL, §8).

## Veelgemaakte fouten

- **De state bag vanaf de client schrijven**, of vanuit een netevent zonder te controleren wie erom vroeg.
- **`GlobalState[key]` lezen binnen de change-handler** (die bevat nog de oude waarde).
- **De eerste lezing vergeten**: een client die start nadat de waarde was ingesteld, toont de standaardstijl.
- **Een permanente `Wait(0)`-thread "om te weten of de speler binnen is".** Poll om de 500 ms en laat werk per frame alleen binnen draaien.
- **Eerst teleporteren, daarna collision aanvragen**, of op collision wachten zonder timeout.
- **Een render target twee keer registreren** of er een vrijgeven dat een ander bord nog gebruikt.
- **`SetTextRenderId` niet teruggeven aan het standaardtarget**: elke andere tekenaanroep gaat dan naar het bord.
- **Elk frame een scaleform-film laden** in plaats van één keer.

## Bronnen

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (bestanden hierboven genoemd)
- Bron van DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, alleen gelezen): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
