---
title: "Recept"
parent: "Utvecklarguide"
grand_parent: "Platser"
nav_order: 4
permalink: "/sv/gta-v/places/guide/recipes.html"
description: "Fem korta recept med beprövade mönster: ladda en fastighet med en stil, byt stil för alla från servern, känn av att \"spelaren är inomhus\" utan en loop per…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Recept

Fem korta recept med beprövade mönster: ladda en fastighet med en stil, byt stil för alla från servern, känn av att "spelaren är inomhus" utan en loop per frame, teleportera in säkert och rita en organisations- eller klubbskylts namn. Kodavsnitten är förkortade versioner av vad DisDev IPL gör; de förutsätter hjälpfunktionen `setActive` från sida 3.

## 1. Ladda en fastighet med en stil (klient)

Exempel: CEO-kontoret Arcadius. Varje stil är en IPL (namn från DisDev IPL:s `data/mpexecutive.json`).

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

Kontrollera bygget först: det här kontoret kräver build 1604 eller högre (`minBuild` i katalogen).

## 2. Byt stil under körning, för alla

Du vill att **servern** ska bestämma (ett admin-kommando, ett köp, ett jobbevent) och att **varje** klient, även de som ansluter sent, ska visa det.

### State bag eller event?

| | State bag (`GlobalState`) | Nätverkshändelse |
|---|---|---|
| Sena anslutare | Läser det aktuella värdet (DisDev IPL läser det en gång vid klientstart) | Missar det om du inte skickar om vid anslutning |
| Flera ändringar i en tick | Du väljer när du skriver (DisDev IPL samlar skrivningar, se nedan) | Ett event var |
| `sv_stateBagStrictMode true` | Bara servern skriver: det är vad du vill ha | Påverkas inte |

För ett **delat, beständigt världstillstånd** passar en state bag bäst. Använd ett event för engångseffekter. Källor: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (globalt tillstånd är "server-set, client-read"; med `sv_stateBagStrictMode` kan bara servern ändra en state bag).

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

### Klient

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

Detaljer från DisDev IPL värda att kopiera:

- **Hanteraren får det nya `value` som argument.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): läs inte `GlobalState[...]` inne i hanteraren.
- **Läs det aktuella värdet en gång vid start** (`GlobalState['...']`), följ sedan ändringarna (`client/main.lua`).
- **Slå ihop ändringar.** DisDev IPL skriver bagen högst en gång var 250:e ms och klienten begär en synkning per tick, oavsett hur många saker som ändrades (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Validera på båda sidor.** Klienten kontrollerar varje id och val mot sin egen katalog så att en förfalskad eller felaktig bag inte kan bryta den (`client/apply.lua`, `validLayers`).
- **Spara på servern** om valet måste överleva en omstart: DisDev IPL använder resourcens key-value-lagring, en nyckel per ändrad interiör (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Vy per spelare** (en besökare ser ägarens dekor): skriv `Player(src).state:set('myres:view', value, true)` från servern och lyssna med bag-filtret `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Lita inte på en begäran från klienten att byta stil.** Om en spelare kan utlösa det (en meny), validera, begränsa frekvensen och kontrollera ägande på servern innan du skriver bagen.

## 3. Känn av att "spelaren är inomhus" billigt

Du behöver ingen `Wait(0)`-loop, och sällan en snabb loop alls.

**Alternativ A: avläs i en långsam tick**, och jämför handtaget du bryr dig om:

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

Det här är mönstret i den loader som de flesta servrar kör (`lib/observers/interiorIdObserver.lua`, 500 ms) och i DisDev IPL:s `Apply.whileInside` (kontroll var 500:e ms, ritning per frame bara medan man är inomhus).

**Alternativ B: styr först efter avstånd** (bäst när du har många interiörer). DisDev IPL lägger varje interiör i ett rutnät på 256 m, sover 1500 ms när ingen interiör finns inom de 9 cellerna runt spelaren, och vaknar till 250 ms bara medan en interiör nära spelaren fortfarande laddas (`client/watcher.lua`). I vila är kostnaden en positionsavläsning och nio cellupplagningar var 1,5 s.

**Om du behöver arbete per frame inomhus** (ritning, culling), kör det bara medan du är inomhus och låt tråden sova utomhus:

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

Skapa den tråden när spelaren kommer nära, sätt `state.stop = true` när hen går därifrån.

## 4. Teleportera in i en interiör säkert

Att teleportera in i en interiör som ännu inte strömmats in får spelaren att falla genom golvet eller in i ett tomrum. Så här gör DisDev IPL:s debug-teleport (`client/debug.lua`, `Debug.teleport`):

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

Regler som gör det robust:

- **Begär IPL:en före teleporten**, så att interiören hinner strömmas in (recept 1).
- **Varje väntan har en timeout** (1 s för toningen, 5 s för kollision). En teleport som väntar för evigt får spelaren att hänga.
- **Fortsätt be om kollision** medan du väntar (anropet `RequestCollisionAtCoord` inne i loopen).
- Tona ut och in: det döljer att objekt poppar fram och att interiören "sätter sig".
- För en interiör med entity sets, tillämpa dem **efter** ankomsten, när `IsInteriorReady(interior)` (sida 3), inte före.

> **Inte verifierat än:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) listas i undersökningen för DisDev IPL som användbara för att hålla en interiör i minnet innan set tillämpas långt från spelaren (undersökningsanteckningar för DisDev IPL, §5), men varken dokumentationen eller vår kod visar det exakta beteendet. Används inte i DisDev IPL i dag.

## 5. Namn på organisation och klubb på skyltar (render targets, scaleform)

CEO-kontoren visar organisationens namn på en väggskärm; motorcykelklubbarnas klubbhus visar klubbens namn på en griffeltavla. Namnen är **inte** entity sets: spelet ritar en scaleform-film på ett **namngivet render target** som är kopplat till en prop-modell. DisDev IPL gör det på samma sätt som spelskripten (`client/signage.lua`, rubriken: "am_mp_property_int").

Definitioner kontrollerade mot spelet (`shared/catalogue.lua`):

| Skylt | Render target | Modell | Scaleform-film | Metod och parametrar |
|---|---|---|---|---|
| CEO-kontor | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; stort render target; ritrektangel `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Motorcykelklubbens klubbhus | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; stort render target; ritrektangel `{0.0975, 0.105, 0.235, 0.35}` |

Argumentet `style` för kontorsskylten är ett heltal per kontorsstil: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

Sekvensen, en gång, när spelaren kommer nära en interiör som har en skylttext:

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

Och **varje frame, bara medan spelaren är inomhus** (använd `whileInside` från recept 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Vid avslut: `SetScaleformMovieAsNoLongerNeeded(movie)` och `ReleaseNamedRendertarget('prop_ex_office_text')` om du registrerade det.

Det DisDev IPL lärde sig den hårda vägen:

- **Ett render target-namn finns bara en gång i hela spelet.** Två kontor delar `prop_ex_office_text`. Reservera det med en **användningsräknare**, släpp det först när den sista användaren slutar, och gör det **omedelbart** vid stopp, aldrig från en tråd som vaknar senare: annars ritar nästa skylt (teleport från ett kontor till ett annat) på ett target som just släpptes (`client/signage.lua`, `Signage.claim` / `unclaim`; även noterat i studions lärdomar, 13/12/2026).
- **Kontrollera innan du registrerar**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; släpp bara det du själv registrerade (`owned`).
- **Ladda filmen en gång, rita per frame bara inomhus.** DisDev IPL laddar när spelaren är inom interiörens radie och ritar bara när `GetInteriorFromEntity` säger att hen är inomhus (kontrolleras var 500:e ms). Ingenting körs när ingen skylttext är satt.
- **Sätt en timeout på laddningen av scaleform** (5 s) och logga en gång om den misslyckas.
- **Skylttexten är vanlig text.** DisDev IPL vägrar `~`, `<` och `>` (spelets formateringskoder) så att ett namn som en spelare valt inte kan injicera formatering (README).
- **En annan loaders version** av kontorsskylten loopar med `Wait(0)` så länge spelaren är på platsen (undersökningsanteckningar för DisDev IPL, §2.6 punkt 6). Undvik det.

Natives som används, alla i natives: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Inte verifierat än:** betydelsen av de två sista heltalsparametrarna i `SET_ORGANISATION_NAME` och av den sista parametern i `DrawScaleformMovie` är inte dokumenterad i våra källor (DisDev IPL skickar `0, 0` och `0`, som spelet gör). Nattklubbarnas namn är entity sets, inte en skylt (undersökningsanteckningar för DisDev IPL, §8).

## Vanliga misstag

- **Att skriva state bagen från klienten**, eller från ett net event utan att kontrollera vem som bad om det.
- **Att läsa `GlobalState[key]` inne i ändringshanteraren** (den innehåller fortfarande det gamla värdet).
- **Att glömma den första avläsningen**: en klient som startar efter att värdet satts visar standardstilen.
- **En permanent `Wait(0)`-tråd "för att veta om spelaren är inomhus".** Avläs var 500:e ms och kör arbete per frame bara inomhus.
- **Att teleportera först och begära kollision efteråt**, eller att vänta på kollision utan timeout.
- **Att registrera ett render target två gånger** eller släppa ett som en annan skylt fortfarande använder.
- **Att inte lämna tillbaka `SetTextRenderId` till standardtargetet**: alla andra ritanrop går då till skylten.
- **Att ladda en scaleform-film varje frame** i stället för en gång.

## Källor

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (filerna som nämns ovan)
- Källkod för DisDev IPL: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, endast läst): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
