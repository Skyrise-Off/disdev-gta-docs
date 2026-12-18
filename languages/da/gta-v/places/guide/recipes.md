---
title: "Opskrifter"
parent: "Udviklerguide"
grand_parent: "Steder"
nav_order: 4
permalink: "/da/gta-v/places/guide/recipes.html"
description: "Fem korte opskrifter med afprøvede mønstre: indlæs en ejendom med en stil, skift stilen for alle fra serveren, registrér \"spilleren er indenfor\" uden en…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Opskrifter

Fem korte opskrifter med afprøvede mønstre: indlæs en ejendom med en stil, skift stilen for alle fra serveren, registrér "spilleren er indenfor" uden en løkke pr. frame, teleportér sikkert ind, og tegn en organisations- eller klubnavn på dets skilt. Kodeeksemplerne er forkortede versioner af det, DisDev IPL gør; de forudsætter hjælperen `setActive` fra side 3.

## 1. Indlæs en ejendom med en stil (client)

Eksempel: Arcadius CEO-kontoret. Hver stil er én IPL (navne fra DisDev IPL's `data/mpexecutive.json`).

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

Tjek builden først: dette kontor kræver build 1604 eller højere (`minBuild` i kataloget).

## 2. Skift stilen under kørsel, for alle

Du vil have, at **serveren** beslutter (en admin-kommando, et køb, en job-begivenhed), og at **alle** clients, også dem der kommer sent, viser det.

### State bag eller event?

| | State bag (`GlobalState`) | Netværksevent |
|---|---|---|
| Sene tilkomne | Læser den nuværende værdi (DisDev IPL læser den én gang ved clientstart) | Misser den, medmindre du sender igen ved tilslutning |
| Flere ændringer i ét tick | Du vælger, hvornår der skrives (DisDev IPL samler skrivninger, se nedenfor) | Ét event for hver |
| `sv_stateBagStrictMode true` | Kun serveren skriver: det er det, du vil have | Upåvirket |

Til en **delt, vedvarende verdenstilstand** passer en state bag bedst. Brug et event til engangseffekter. Kilder: [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/) (global state er "server-set, client-read"; med `sv_stateBagStrictMode` kan kun serveren ændre en state bag).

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

Detaljer værd at kopiere fra DisDev IPL:

- **Handleren modtager den nye `value` som argument.** "The old value is still stored in the state bag at the time this callback executes" ([`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF)): læs ikke `GlobalState[...]` inde i handleren.
- **Læs den nuværende værdi én gang ved start** (`GlobalState['...']`), og følg derefter ændringer (`client/main.lua`).
- **Saml ændringer.** DisDev IPL skriver baggen højst hvert 250. ms, og clienten beder om én synkronisering pr. tick, uanset hvor mange ting der er ændret (`server/state.lua`: `PUBLISH_MS = 250`; `client/main.lua`: `requestSync`).
- **Valider på begge sider.** Clienten kontrollerer hvert id og valg mod sit eget katalog, så en forfalsket eller uoverensstemmende bag ikke kan ødelægge den (`client/apply.lua`, `validLayers`).
- **Gem på serveren**, hvis valget skal overleve en genstart: DisDev IPL bruger resourcens key-value-lager, én nøgle pr. ændret interiør (`server/persist.lua`; [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`).
- **Visning pr. spiller** (en gæst ser ejerens indretning): skriv `Player(src).state:set('myres:view', value, true)` fra serveren, og lyt med bag-filteret `('player:%d'):format(GetPlayerServerId(PlayerId()))` (`client/main.lua`).
- **Stol ikke på en forespørgsel fra clienten om at ændre stilen.** Hvis en spiller kan udløse det (en menu), så valider, begræns hastigheden og tjek ejerskab på serveren, før du skriver baggen.

## 3. Registrér billigt, at "spilleren er indenfor"

Du behøver ikke en `Wait(0)`-løkke, og du behøver sjældent en hurtig løkke overhovedet.

**Mulighed A: poll på et langsomt tick**, og sammenlign det handle, du interesserer dig for:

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

Det er mønsteret i den loader, de fleste servere kører (`lib/observers/interiorIdObserver.lua`, 500 ms), og i DisDev IPL's `Apply.whileInside` (tjek hvert 500. ms, tegn pr. frame kun mens man er indenfor).

**Mulighed B: filtrér først efter afstand** (bedst, når du har mange interiører). DisDev IPL lægger hvert interiør i et gitter på 256 m, sover 1500 ms, når intet interiør er inden for de 9 celler omkring spilleren, og vågner kun til 250 ms, mens et interiør nær spilleren stadig indlæses (`client/watcher.lua`). I hvile er omkostningen ét positionslæs og ni celleopslag hvert 1,5. s.

**Hvis du har brug for arbejde pr. frame indenfor** (tegning, culling), så kør det kun, mens man er indenfor, og lad tråden sove udenfor:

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

Opret den tråd, når spilleren kommer tæt på, og sæt `state.stop = true`, når han forlader stedet.

## 4. Teleportér sikkert ind i et interiør

At teleportere ind i et interiør, der endnu ikke er streamet, får spilleren til at falde gennem gulvet eller ind i et tomrum. Det, DisDev IPL's debug-teleport gør (`client/debug.lua`, `Debug.teleport`):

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

Regler, der gør den robust:

- **Anmod om IPL'en før teleporten**, så interiøret har en chance for at streame (opskrift 1).
- **Hver ventetid har en timeout** (1 s til fade, 5 s til kollision). En teleport, der venter for evigt, hænger spilleren.
- **Bliv ved med at bede om kollision**, mens du venter (kaldet til `RequestCollisionAtCoord` inde i løkken).
- Fade ud og ind: det skjuler pop-in og interiørets "sætten sig".
- For et interiør med entity sets skal du anvende dem **efter** ankomsten, når `IsInteriorReady(interior)` er sand (side 3), ikke før.

> **Endnu ikke verificeret:** `PinInteriorInMemory` / `UnpinInterior` ([`PinInteriorInMemory`](https://docs.fivem.net/natives/?_0x2CA429C029CCF247), `UnpinInterior.md`) er opført i DisDev IPL's undersøgelse som nyttige til at holde et interiør i hukommelsen, før sets anvendes væk fra spilleren (DisDev IPL-undersøgelsesnoter, §5), men hverken dokumentationen eller vores kode viser den præcise adfærd. Bruges ikke i DisDev IPL i dag.

## 5. Organisations- og klubnavne på skilte (render targets, scaleform)

CEO-kontorerne viser organisationens navn på en vægskærm; rockerklubhusene viser klubbens navn på en tavle. Navnene er **ikke** entity sets: spillet tegner en scaleform-film på et **navngivet render target**, der er koblet til en prop-model. DisDev IPL gør det på samme måde som spillets scripts (`client/signage.lua`, header: "am_mp_property_int").

Definitioner kontrolleret mod spillet (`shared/catalogue.lua`):

| Skilt | Render target | Model | Scaleform-film | Metode og parametre |
|---|---|---|---|---|
| CEO-kontor | `prop_ex_office_text` | `ex_prop_ex_office_text` | `ORGANISATION_NAME` | `SET_ORGANISATION_NAME(text, style, 0, 0)`; stort render target; tegnerektangel `{0.196, 0.245, 0.46, 0.66}`, gfx align `73, 73` |
| Rockerklubhus | `clubname_blackboard_01a` | `bkr_prop_clubhouse_blackboard_01a` | `CLUBHOUSE_NAME` | `SET_CLUBHOUSE_NAME(text, 0, 0)`; stort render target; tegnerektangel `{0.0975, 0.105, 0.235, 0.35}` |

Argumentet `style` for kontorskiltet er et heltal for hver kontorstil: `rich 0, cool 1, contrast 2, warm 3, classical 4, vintage 5, ice 6, conservative 7, polished 8`.

Rækkefølgen, én gang, når spilleren kommer tæt på et interiør, der har en skilttekst:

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

Og **hver frame, kun mens spilleren er indenfor** (brug `whileInside` fra opskrift 3):

```lua
SetTextRenderId(renderId)
SetScriptGfxDrawOrder(4)
SetScriptGfxDrawBehindPausemenu(true)
SetScriptGfxAlign(73, 73)                                         -- office only
DrawScaleformMovie(movie, 0.196, 0.245, 0.46, 0.66, 255, 255, 255, 255, 0)
SetTextRenderId(GetDefaultScriptRendertargetRenderId())           -- always give the default back
ResetScriptGfxAlign()                                             -- office only
```

Når man forlader stedet: `SetScaleformMovieAsNoLongerNeeded(movie)` og `ReleaseNamedRendertarget('prop_ex_office_text')`, hvis du registrerede det.

Det, DisDev IPL lærte den hårde måde:

- **Et render target-navn findes kun én gang i hele spillet.** To kontorer deler `prop_ex_office_text`. Reservér det med en **brugstæller**, frigiv det kun, når den sidste bruger stopper, og gør det **med det samme** ved stop, aldrig fra en tråd, der vågner senere: ellers tegner det næste skilt (teleport fra ét kontor til et andet) på et target, der netop er frigivet (`client/signage.lua`, `Signage.claim` / `unclaim`; også noteret i studiets lektioner, 13/12/2026).
- **Tjek, før du registrerer**: `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`; frigiv kun det, du selv har registreret (`owned`).
- **Indlæs filmen én gang, tegn pr. frame kun indenfor.** DisDev IPL indlæser, når spilleren er inden for interiørets radius, og tegner kun, når `GetInteriorFromEntity` siger, at han er indenfor (tjekket hvert 500. ms). Intet kører, når ingen skilttekst er sat.
- **Sæt timeout på scaleform-indlæsningen** (5 s), og log én gang, hvis den fejler.
- **Skiltteksten er almindelig tekst.** DisDev IPL afviser `~`, `<` og `>` (spillets formateringskoder), så et navn valgt af en spiller ikke kan indsprøjte formatering (README).
- **En anden loaders version** af kontorskiltet kører i løkke med `Wait(0)`, så længe spilleren er på stedet (DisDev IPL-undersøgelsesnoter, §2.6 punkt 6). Undgå den.

Brugte natives, alle i natives: `HUD/RegisterNamedRendertarget`, `LinkNamedRendertarget`, `IsNamedRendertargetRegistered`, `IsNamedRendertargetLinked`, `GetNamedRendertargetRenderId`, `ReleaseNamedRendertarget`, `SetTextRenderId`, `GetDefaultScriptRendertargetRenderId`; `GRAPHICS/RequestScaleformMovie`, `HasScaleformMovieLoaded`, `BeginScaleformMovieMethod`, `ScaleformMovieMethodAddParamLiteralString`, `ScaleformMovieMethodAddParamInt`, `EndScaleformMovieMethod`, `SetScaleformMovieToUseLargeRt`, `DrawScaleformMovie`, `SetScriptGfxDrawOrder`, `SetScriptGfxDrawBehindPausemenu`, `SetScriptGfxAlign`, `ResetScriptGfxAlign`, `SetScaleformMovieAsNoLongerNeeded`.

> **Endnu ikke verificeret:** betydningen af de sidste to heltalsparametre i `SET_ORGANISATION_NAME` og af den sidste parameter i `DrawScaleformMovie` er ikke dokumenteret i vores kilder (DisDev IPL sender `0, 0` og `0`, som spillet gør). Natklubbernes navne er entity sets, ikke et skilt (DisDev IPL-undersøgelsesnoter, §8).

## Almindelige fejl

- **At skrive state baggen fra clienten**, eller fra et net-event uden at tjekke, hvem der bad om det.
- **At læse `GlobalState[key]` inde i change-handleren** (den har stadig den gamle værdi).
- **At glemme den indledende læsning**: en client, der starter, efter værdien blev sat, viser standardstilen.
- **En permanent `Wait(0)`-tråd "for at vide, om spilleren er indenfor".** Poll hvert 500. ms, og kør arbejde pr. frame kun indenfor.
- **At teleportere først og bede om kollision bagefter**, eller at vente på kollision uden timeout.
- **At registrere et render target to gange** eller frigive et, som et andet skilt stadig bruger.
- **At undlade at give `SetTextRenderId` tilbage til standardtargettet**: så går hvert andet tegnekald til skiltet.
- **At indlæse en scaleform-film hver frame** i stedet for én gang.

## Kilder

- [`AddStateBagChangeHandler`](https://docs.fivem.net/natives/?_0x5BA35AAF), [docs.fivem.net/docs/scripting-manual/networking/state-bags/](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/), natives `kvp`
- natives `INTERIOR`, `STREAMING/`, `ENTITY/`, `CAM/`, `HUD/`, `GRAPHICS/` (filer nævnt ovenfor)
- DisDev IPL-kilde: `server/state.lua`, `server/persist.lua`, `client/main.lua`, `client/apply.lua`, `client/watcher.lua`, `client/signage.lua`, `client/debug.lua`, `shared/catalogue.lua`
- `bob74_ipl` (MIT, kun læst): `lib/observers/interiorIdObserver.lua`, `lib/common.lua`
